// RustApp.cs — Oxide/Carbon Plugin for RustPanel
// Compatible with both Oxide (uMod) and Carbon frameworks
// Place in oxide/plugins/ or carbon/plugins/
// Pair with panel: ra.pair {code}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Newtonsoft.Json;
using Oxide.Core;
using Oxide.Core.Libraries;
using Oxide.Core.Libraries.Covalence;
using Oxide.Core.Plugins;
using Oxide.Game.Rust.Cui;
using UnityEngine;

namespace Oxide.Plugins
{
    [Info("RustApp", "RustPanel", "2.0.0")]
    [Description("Connects your Rust server to the RustPanel web admin panel")]
    public class RustApp : RustPlugin
    {
        #region Configuration

        private Configuration _config;

        private class Configuration
        {
            [JsonProperty("[UI] Chat commands")]
            public List<string> ChatCommands { get; set; } = new List<string> { "report", "reports" };

            [JsonProperty("[UI] Report reasons")]
            public List<string> ReportReasons { get; set; } = new List<string> { "Cheat", "Macros", "Abuse" };

            [JsonProperty("[UI] Cooldown between reports (seconds)")]
            public int ReportCooldown { get; set; } = 300;

            [JsonProperty("[UI] Auto-parse reports from F7 (ingame reports)")]
            public bool AutoParseF7Reports { get; set; } = true;

            [JsonProperty("[UI] Show 'recently checked' checkbox (amount of days)")]
            public int RecentlyCheckedDays { get; set; } = 7;

            [JsonProperty("[Chat] SteamID for message avatar")]
            public string ChatAvatarSteamId { get; set; } = "76561198134964268";

            [JsonProperty("[Check] Command to send contact")]
            public string ContactCommand { get; set; } = "contact";

            [JsonProperty("[Components • Custom actions] Allow console command execution")]
            public bool AllowConsoleCommands { get; set; } = true;

            [JsonProperty("[Components • Signages] Collect signages")]
            public bool CollectSignages { get; set; } = true;

            [JsonProperty("[Components • Kills] Collect kills")]
            public bool CollectKills { get; set; } = true;

            [JsonProperty("[Components • Mutes] Support mutes system")]
            public bool SupportMutes { get; set; } = true;

            [JsonProperty("[Connection] API URL")]
            public string ApiUrl { get; set; } = "https://api.rustpanel.com";

            [JsonProperty("[Connection] WebSocket URL")]
            public string WebSocketUrl { get; set; } = "wss://ws.rustpanel.com";

            [JsonProperty("[Connection] Server Token")]
            public string ServerToken { get; set; } = "";

            [JsonProperty("[Connection] Reconnect interval (seconds)")]
            public int ReconnectInterval { get; set; } = 30;
        }

        protected override void LoadDefaultConfig()
        {
            _config = new Configuration();
            SaveConfig();
        }

        protected override void LoadConfig()
        {
            base.LoadConfig();
            try
            {
                _config = Config.ReadObject<Configuration>();
                if (_config == null)
                {
                    LoadDefaultConfig();
                }
            }
            catch
            {
                LoadDefaultConfig();
            }
        }

        protected override void SaveConfig() => Config.WriteObject(_config);

        #endregion

        #region Data Storage

        private Dictionary<string, DateTime> _reportCooldowns = new Dictionary<string, DateTime>();
        private Dictionary<string, PlayerSession> _playerSessions = new Dictionary<string, PlayerSession>();
        private Dictionary<string, MuteInfo> _mutedPlayers = new Dictionary<string, MuteInfo>();
        private bool _isPaired = false;
        private bool _isConnected = false;

        private class PlayerSession
        {
            public string SteamId { get; set; }
            public string Name { get; set; }
            public string IpAddress { get; set; }
            public DateTime ConnectedAt { get; set; }
            public bool IsAlive { get; set; }
            public Vector3 Position { get; set; }
            public string Language { get; set; }
            public float Ping { get; set; }
        }

        private class MuteInfo
        {
            public string SteamId { get; set; }
            public string Reason { get; set; }
            public DateTime ExpiresAt { get; set; }
            public bool IsPermanent { get; set; }
        }

        #endregion

        #region Oxide Hooks

        private void Init()
        {
            foreach (var cmd in _config.ChatCommands)
            {
                AddCovalenceCommand(cmd, nameof(CmdReport));
            }
            AddCovalenceCommand(_config.ContactCommand, nameof(CmdContact));

            if (!string.IsNullOrEmpty(_config.ServerToken))
            {
                _isPaired = true;
                ConnectToPanel();
            }
        }

        private void OnServerInitialized()
        {
            foreach (var player in BasePlayer.activePlayerList)
            {
                TrackPlayerSession(player);
            }

            timer.Every(30f, SendHeartbeat);
            timer.Every(60f, SendPlayerPositions);
        }

        private void Unload()
        {
            DisconnectFromPanel();
            foreach (var player in BasePlayer.activePlayerList)
            {
                CuiHelper.DestroyUi(player, "RustApp_ReportUI");
            }
        }

        private void OnPlayerConnected(BasePlayer player)
        {
            if (player == null) return;

            TrackPlayerSession(player);

            SendToPanel("player.connect", new
            {
                steam_id = player.UserIDString,
                name = player.displayName,
                ip = player.net?.connection?.ipaddress?.Split(':')[0] ?? "unknown",
                language = player.net?.connection?.info?.GetString("global.language", "en") ?? "en",
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });

            CheckPlayerAlerts(player);
        }

        private void OnPlayerDisconnected(BasePlayer player, string reason)
        {
            if (player == null) return;

            SendToPanel("player.disconnect", new
            {
                steam_id = player.UserIDString,
                name = player.displayName,
                reason = reason,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });

            _playerSessions.Remove(player.UserIDString);
        }

        private object OnPlayerChat(BasePlayer player, string message, ConVar.Chat.ChatChannel channel)
        {
            if (player == null || string.IsNullOrEmpty(message)) return null;

            if (_config.SupportMutes && IsPlayerMuted(player.UserIDString))
            {
                SendReply(player, "You are muted and cannot send messages.");
                return true;
            }

            string chatType = channel switch
            {
                ConVar.Chat.ChatChannel.Global => "global",
                ConVar.Chat.ChatChannel.Team => "team",
                _ => "global"
            };

            SendToPanel("chat.message", new
            {
                steam_id = player.UserIDString,
                name = player.displayName,
                message = message,
                type = chatType,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });

            return null;
        }

        private void OnPlayerDeath(BasePlayer victim, HitInfo info)
        {
            if (!_config.CollectKills || victim == null || info == null) return;

            var attacker = info.InitiatorPlayer;
            if (attacker == null || attacker == victim) return;

            SendToPanel("kill", new
            {
                attacker_steam_id = attacker.UserIDString,
                attacker_name = attacker.displayName,
                victim_steam_id = victim.UserIDString,
                victim_name = victim.displayName,
                weapon = info.WeaponPrefab?.ShortPrefabName ?? "unknown",
                distance = Math.Round(Vector3.Distance(attacker.transform.position, victim.transform.position), 1),
                bodypart = info.boneName ?? "unknown",
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        private void OnPlayerReported(BasePlayer reporter, string targetName, string targetId, string subject, string message, string type)
        {
            if (!_config.AutoParseF7Reports) return;

            SendToPanel("report", new
            {
                reporter_steam_id = reporter.UserIDString,
                reporter_name = reporter.displayName,
                target_steam_id = targetId,
                target_name = targetName,
                reason = subject,
                message = message,
                source = "F7",
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        private void OnSignUpdated(Signage sign, BasePlayer player)
        {
            if (!_config.CollectSignages || sign == null || player == null) return;

            var imageData = Convert.ToBase64String(sign.textureIDs.SelectMany(id =>
                FileStorage.server.Get(id, FileStorage.Type.png, sign.net.ID) ?? Array.Empty<byte>()
            ).ToArray());

            SendToPanel("sign.update", new
            {
                steam_id = player.UserIDString,
                name = player.displayName,
                sign_type = sign.ShortPrefabName,
                position = new { x = sign.transform.position.x, y = sign.transform.position.y, z = sign.transform.position.z },
                image_data = imageData,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        private void OnPlayerSleepEnded(BasePlayer player)
        {
            if (player == null) return;
            UpdatePlayerState(player, true);
        }

        private void OnEntityDeath(BaseCombatEntity entity, HitInfo info)
        {
            var player = entity as BasePlayer;
            if (player == null) return;
            UpdatePlayerState(player, false);
        }

        private void OnSleepingBagAssigned(SleepingBag bag, ulong newOwnerId)
        {
            if (bag == null) return;

            var previousOwner = bag.OwnerID;

            SendToPanel("sleepingbag.transfer", new
            {
                from_steam_id = previousOwner.ToString(),
                to_steam_id = newOwnerId.ToString(),
                bag_name = bag.niceName,
                position = new { x = bag.transform.position.x, y = bag.transform.position.y, z = bag.transform.position.z },
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        private void OnUserNameUpdated(string id, string oldName, string newName)
        {
            SendToPanel("player.namechange", new
            {
                steam_id = id,
                old_name = oldName,
                new_name = newName,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        #endregion

        #region Commands

        [ConsoleCommand("ra.pair")]
        private void CmdPair(ConsoleSystem.Arg arg)
        {
            if (!arg.IsAdmin) return;

            var code = arg.GetString(0);
            if (string.IsNullOrEmpty(code))
            {
                arg.ReplyWith("Usage: ra.pair <code>");
                return;
            }

            PairWithPanel(code, (success, token) =>
            {
                if (success)
                {
                    _config.ServerToken = token;
                    SaveConfig();
                    _isPaired = true;
                    ConnectToPanel();
                    arg.ReplyWith("[RustApp] Successfully paired with RustPanel!");
                }
                else
                {
                    arg.ReplyWith("[RustApp] Failed to pair. Check your code and try again.");
                }
            });
        }

        [ConsoleCommand("ra.status")]
        private void CmdStatus(ConsoleSystem.Arg arg)
        {
            if (!arg.IsAdmin) return;

            arg.ReplyWith($"[RustApp] Status: {(_isPaired ? "Paired" : "Not paired")} | " +
                          $"Connected: {(_isConnected ? "Yes" : "No")} | " +
                          $"Players tracked: {_playerSessions.Count} | " +
                          $"Muted players: {_mutedPlayers.Count}");
        }

        [ConsoleCommand("ra.unpair")]
        private void CmdUnpair(ConsoleSystem.Arg arg)
        {
            if (!arg.IsAdmin) return;

            _config.ServerToken = "";
            SaveConfig();
            _isPaired = false;
            DisconnectFromPanel();
            arg.ReplyWith("[RustApp] Server unpaired from RustPanel.");
        }

        private void CmdReport(IPlayer iplayer, string command, string[] args)
        {
            var player = iplayer.Object as BasePlayer;
            if (player == null) return;

            if (command == "reports" || (args.Length > 0 && args[0] == "list"))
            {
                ShowMyReportsUI(player);
                return;
            }

            ShowReportUI(player);
        }

        private void CmdContact(IPlayer iplayer, string command, string[] args)
        {
            var player = iplayer.Object as BasePlayer;
            if (player == null) return;

            if (args.Length == 0)
            {
                SendReply(player, "Usage: /contact <your contact info>");
                return;
            }

            var contactInfo = string.Join(" ", args);

            SendToPanel("check.contact", new
            {
                steam_id = player.UserIDString,
                name = player.displayName,
                contact = contactInfo,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });

            SendReply(player, "Your contact information has been sent to the moderator.");
        }

        #endregion

        #region Report UI

        private void ShowReportUI(BasePlayer player)
        {
            if (_reportCooldowns.TryGetValue(player.UserIDString, out var lastReport))
            {
                var remaining = _config.ReportCooldown - (DateTime.UtcNow - lastReport).TotalSeconds;
                if (remaining > 0)
                {
                    SendReply(player, $"You must wait {Math.Ceiling(remaining)} seconds before submitting another report.");
                    return;
                }
            }

            var container = new CuiElementContainer();

            container.Add(new CuiPanel
            {
                Image = { Color = "0 0 0 0.85", Material = "assets/content/ui/uibackgroundblur.mat" },
                RectTransform = { AnchorMin = "0 0", AnchorMax = "1 1" },
                CursorEnabled = true
            }, "Overlay", "RustApp_ReportUI");

            container.Add(new CuiPanel
            {
                Image = { Color = "0.1 0.11 0.13 1" },
                RectTransform = { AnchorMin = "0.3 0.25", AnchorMax = "0.7 0.75" }
            }, "RustApp_ReportUI", "RustApp_ReportPanel");

            container.Add(new CuiLabel
            {
                Text = { Text = "REPORT PLAYER", FontSize = 18, Align = TextAnchor.MiddleCenter, Color = "0.9 0.92 0.93 1" },
                RectTransform = { AnchorMin = "0 0.85", AnchorMax = "1 0.95" }
            }, "RustApp_ReportPanel");

            container.Add(new CuiLabel
            {
                Text = { Text = "Select a reason:", FontSize = 12, Align = TextAnchor.MiddleLeft, Color = "0.6 0.63 0.66 1" },
                RectTransform = { AnchorMin = "0.05 0.7", AnchorMax = "0.95 0.8" }
            }, "RustApp_ReportPanel");

            float buttonY = 0.55f;
            foreach (var reason in _config.ReportReasons)
            {
                container.Add(new CuiButton
                {
                    Button = { Color = "0.29 0.55 0.96 0.8", Command = $"ra.report.select {reason}" },
                    RectTransform = { AnchorMin = $"0.05 {buttonY}", AnchorMax = $"0.95 {buttonY + 0.1f}" },
                    Text = { Text = reason, FontSize = 14, Align = TextAnchor.MiddleCenter, Color = "1 1 1 1" }
                }, "RustApp_ReportPanel");
                buttonY -= 0.15f;
            }

            container.Add(new CuiButton
            {
                Button = { Color = "0.8 0.2 0.2 0.6", Command = "ra.report.close" },
                RectTransform = { AnchorMin = "0.05 0.05", AnchorMax = "0.95 0.15" },
                Text = { Text = "CLOSE", FontSize = 12, Align = TextAnchor.MiddleCenter, Color = "1 1 1 0.8" }
            }, "RustApp_ReportPanel");

            CuiHelper.DestroyUi(player, "RustApp_ReportUI");
            CuiHelper.AddUi(player, container);
        }

        private void ShowMyReportsUI(BasePlayer player)
        {
            SendReply(player, "Your recent reports are being loaded...");
            SendToPanel("reports.list", new
            {
                steam_id = player.UserIDString,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        [ConsoleCommand("ra.report.close")]
        private void CmdReportClose(ConsoleSystem.Arg arg)
        {
            var player = arg.Player();
            if (player == null) return;
            CuiHelper.DestroyUi(player, "RustApp_ReportUI");
        }

        [ConsoleCommand("ra.report.select")]
        private void CmdReportSelect(ConsoleSystem.Arg arg)
        {
            var player = arg.Player();
            if (player == null) return;

            var reason = arg.GetString(0);
            CuiHelper.DestroyUi(player, "RustApp_ReportUI");

            SendReply(player, $"Report submitted with reason: {reason}");
            _reportCooldowns[player.UserIDString] = DateTime.UtcNow;
        }

        #endregion

        #region Plugin API

        /// <summary>Ban a player via the panel</summary>
        [HookMethod("RA_BanPlayer")]
        private void RA_BanPlayer(string steam_id, string reason, string duration, bool global, bool ban_ip, string comment = "")
        {
            SendToPanel("ban.create", new
            {
                steam_id,
                reason,
                duration,
                global,
                ban_ip,
                comment,
                source = "plugin_api",
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        /// <summary>Mute a player via the panel</summary>
        [HookMethod("RustApp_PlayerMuteCreate")]
        private void RustApp_PlayerMuteCreate(string targetSteamId, string reason, string duration, string comment, string referenceMessageText, bool broadcast)
        {
            var expiry = ParseDuration(duration);

            _mutedPlayers[targetSteamId] = new MuteInfo
            {
                SteamId = targetSteamId,
                Reason = reason,
                ExpiresAt = expiry,
                IsPermanent = duration == "0" || duration.ToLower() == "permanent"
            };

            SendToPanel("mute.create", new
            {
                steam_id = targetSteamId,
                reason,
                duration,
                comment,
                reference_message = referenceMessageText,
                broadcast,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });

            if (broadcast)
            {
                var target = BasePlayer.Find(targetSteamId);
                if (target != null)
                {
                    SendReply(target, $"You have been muted. Reason: {reason}");
                }
            }
        }

        /// <summary>Save a direct message for logging</summary>
        [HookMethod("RA_DirectMessageHandler")]
        private void RA_DirectMessageHandler(string from, string to, string message)
        {
            SendToPanel("chat.message", new
            {
                steam_id = from,
                target_steam_id = to,
                message,
                type = "private",
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        /// <summary>Submit a report from another plugin</summary>
        [HookMethod("RA_ReportSend")]
        private void RA_ReportSend(string initiator_steam_id, string target_steam_id, string reason, string message = "")
        {
            SendToPanel("report", new
            {
                reporter_steam_id = initiator_steam_id,
                target_steam_id,
                reason,
                message,
                source = "API",
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        #endregion

        #region Plugin Hooks

        /// <summary>Hook: Return true to ignore a ban for a specific player</summary>
        private bool CanIgnoreBan(string steamId)
        {
            var result = Interface.CallHook("RustApp_CanIgnoreBan", steamId);
            return result is true;
        }

        /// <summary>Hook: Get custom tags for player profile</summary>
        private List<string> GetCustomTags(BasePlayer player)
        {
            var result = Interface.CallHook("RustApp_CustomTags", player);
            return result as List<string> ?? new List<string>();
        }

        /// <summary>Hook: Get custom fields for player profile</summary>
        private Dictionary<string, string> GetCustomFields(BasePlayer player)
        {
            var result = Interface.CallHook("RustApp_CustomFields", player);
            return result as Dictionary<string, string> ?? new Dictionary<string, string>();
        }

        #endregion

        #region Panel Communication

        private void ConnectToPanel()
        {
            if (string.IsNullOrEmpty(_config.ServerToken))
            {
                PrintWarning("[RustApp] Server not paired. Use 'ra.pair <code>' to connect.");
                return;
            }

            SendServerInfo();
            _isConnected = true;
            Puts("[RustApp] Connected to RustPanel successfully.");
        }

        private void DisconnectFromPanel()
        {
            _isConnected = false;
            Puts("[RustApp] Disconnected from RustPanel.");
        }

        private void PairWithPanel(string code, Action<bool, string> callback)
        {
            var body = JsonConvert.SerializeObject(new
            {
                code,
                server_name = ConVar.Server.hostname,
                server_ip = ConVar.Server.ip,
                server_port = ConVar.Server.port,
                max_players = ConVar.Server.maxplayers,
                map = ConVar.Server.level,
                plugin_version = Version.ToString()
            });

            webrequest.Enqueue($"{_config.ApiUrl}/v1/servers/pair", body, (code_resp, response) =>
            {
                if (code_resp == 200)
                {
                    var data = JsonConvert.DeserializeObject<Dictionary<string, string>>(response);
                    callback(true, data.ContainsKey("token") ? data["token"] : "");
                }
                else
                {
                    PrintError($"[RustApp] Pairing failed: HTTP {code_resp}");
                    callback(false, "");
                }
            }, this, RequestMethod.POST, new Dictionary<string, string>
            {
                { "Content-Type", "application/json" }
            });
        }

        private void SendToPanel(string eventType, object data)
        {
            if (!_isPaired || !_isConnected) return;

            var payload = JsonConvert.SerializeObject(new
            {
                @event = eventType,
                data,
                server_token = _config.ServerToken
            });

            webrequest.Enqueue($"{_config.ApiUrl}/v1/events", payload, (code, response) =>
            {
                if (code != 200 && code != 201)
                {
                    PrintWarning($"[RustApp] Failed to send {eventType}: HTTP {code}");
                }
            }, this, RequestMethod.POST, new Dictionary<string, string>
            {
                { "Content-Type", "application/json" },
                { "Authorization", $"Bearer {_config.ServerToken}" }
            });
        }

        private void SendServerInfo()
        {
            SendToPanel("server.info", new
            {
                hostname = ConVar.Server.hostname,
                ip = ConVar.Server.ip,
                port = ConVar.Server.port,
                max_players = ConVar.Server.maxplayers,
                current_players = BasePlayer.activePlayerList.Count,
                map = ConVar.Server.level,
                world_size = ConVar.Server.worldsize,
                seed = ConVar.Server.seed,
                fps = Performance.report.frameRate,
                entities = BaseNetworkable.serverEntities.Count,
                plugin_version = Version.ToString(),
                oxide_version = OxideMod.Version.ToString()
            });
        }

        private void SendHeartbeat()
        {
            SendToPanel("heartbeat", new
            {
                current_players = BasePlayer.activePlayerList.Count,
                fps = Performance.report.frameRate,
                entities = BaseNetworkable.serverEntities.Count,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        private void SendPlayerPositions()
        {
            var positions = BasePlayer.activePlayerList.Select(p => new
            {
                steam_id = p.UserIDString,
                x = Math.Round(p.transform.position.x, 1),
                y = Math.Round(p.transform.position.y, 1),
                z = Math.Round(p.transform.position.z, 1),
                alive = p.IsAlive(),
                ping = Network.Net.sv.GetAveragePing(p.net.connection)
            }).ToList();

            SendToPanel("players.positions", new { players = positions });
        }

        #endregion

        #region Panel Command Handlers

        [ConsoleCommand("ra.execute")]
        private void CmdExecuteFromPanel(ConsoleSystem.Arg arg)
        {
            if (!arg.IsRcon) return;

            var action = arg.GetString(0);
            var targetSteamId = arg.GetString(1);
            var data = arg.GetString(2);

            switch (action)
            {
                case "ban":
                    ExecuteBan(targetSteamId, data);
                    break;
                case "kick":
                    ExecuteKick(targetSteamId, data);
                    break;
                case "mute":
                    ExecuteMute(targetSteamId, data);
                    break;
                case "unmute":
                    ExecuteUnmute(targetSteamId);
                    break;
                case "custom":
                    if (_config.AllowConsoleCommands)
                        ConsoleSystem.Run(ConsoleSystem.Option.Server, data);
                    break;
                case "chat":
                    ExecuteChatMessage(data);
                    break;
                case "inspect":
                    ExecuteInspection(targetSteamId);
                    break;
            }
        }

        private void ExecuteBan(string steamId, string data)
        {
            if (CanIgnoreBan(steamId))
            {
                Puts($"[RustApp] Ban ignored for {steamId} (RustApp_CanIgnoreBan returned true)");
                return;
            }

            var banData = JsonConvert.DeserializeAnonymousType(data, new { reason = "", duration = "", ban_ip = false, destroy_buildings = false });
            var player = BasePlayer.Find(steamId);

            if (banData.ban_ip && player?.net?.connection != null)
            {
                var ip = player.net.connection.ipaddress.Split(':')[0];
                ConsoleSystem.Run(ConsoleSystem.Option.Server, $"banid {steamId} \"{player?.displayName ?? steamId}\" \"{banData.reason}\"");
            }
            else
            {
                ConsoleSystem.Run(ConsoleSystem.Option.Server, $"banid {steamId} \"{player?.displayName ?? steamId}\" \"{banData.reason}\"");
            }

            if (player != null)
            {
                player.Kick($"Banned: {banData.reason}");
            }

            SendToPanel("ban.executed", new { steam_id = steamId, reason = banData.reason });
        }

        private void ExecuteKick(string steamId, string reason)
        {
            var player = BasePlayer.Find(steamId);
            if (player != null)
            {
                player.Kick(reason ?? "Kicked by administrator");
                SendToPanel("kick.executed", new { steam_id = steamId, reason });
            }
        }

        private void ExecuteMute(string steamId, string data)
        {
            var muteData = JsonConvert.DeserializeAnonymousType(data, new { reason = "", duration = "" });
            var expiry = ParseDuration(muteData.duration);

            _mutedPlayers[steamId] = new MuteInfo
            {
                SteamId = steamId,
                Reason = muteData.reason,
                ExpiresAt = expiry,
                IsPermanent = muteData.duration == "0"
            };

            var player = BasePlayer.Find(steamId);
            if (player != null)
            {
                SendReply(player, $"You have been muted. Reason: {muteData.reason}");
            }
        }

        private void ExecuteUnmute(string steamId)
        {
            _mutedPlayers.Remove(steamId);
            var player = BasePlayer.Find(steamId);
            if (player != null)
            {
                SendReply(player, "You have been unmuted.");
            }
        }

        private void ExecuteChatMessage(string data)
        {
            var chatData = JsonConvert.DeserializeAnonymousType(data, new { message = "", target_steam_id = "" });

            if (!string.IsNullOrEmpty(chatData.target_steam_id))
            {
                var target = BasePlayer.Find(chatData.target_steam_id);
                if (target != null)
                {
                    SendReply(target, $"[Admin] {chatData.message}");
                }
            }
            else
            {
                ConsoleSystem.Broadcast("chat.add", 2, _config.ChatAvatarSteamId, $"<color=#4B8BF5>[RustPanel]</color> {chatData.message}");
            }
        }

        private void ExecuteInspection(string steamId)
        {
            var player = BasePlayer.Find(steamId);
            if (player == null) return;

            SendReply(player, "<size=16><color=#4B8BF5>[RustPanel]</color> You are being checked by a moderator.</size>");
            SendReply(player, $"Use <color=#4B8BF5>/{_config.ContactCommand} <your Discord/Telegram></color> to provide your contact information.");

            SendToPanel("inspect.started", new
            {
                steam_id = steamId,
                name = player.displayName,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        #endregion

        #region Helpers

        private void TrackPlayerSession(BasePlayer player)
        {
            _playerSessions[player.UserIDString] = new PlayerSession
            {
                SteamId = player.UserIDString,
                Name = player.displayName,
                IpAddress = player.net?.connection?.ipaddress?.Split(':')[0] ?? "unknown",
                ConnectedAt = DateTime.UtcNow,
                IsAlive = player.IsAlive(),
                Position = player.transform.position,
                Language = player.net?.connection?.info?.GetString("global.language", "en") ?? "en",
                Ping = player.net?.connection != null ? Network.Net.sv.GetAveragePing(player.net.connection) : 0
            };
        }

        private void UpdatePlayerState(BasePlayer player, bool isAlive)
        {
            if (_playerSessions.TryGetValue(player.UserIDString, out var session))
            {
                session.IsAlive = isAlive;
                session.Position = player.transform.position;
            }
        }

        private bool IsPlayerMuted(string steamId)
        {
            if (!_mutedPlayers.TryGetValue(steamId, out var mute)) return false;

            if (!mute.IsPermanent && DateTime.UtcNow >= mute.ExpiresAt)
            {
                _mutedPlayers.Remove(steamId);
                return false;
            }

            return true;
        }

        private void CheckPlayerAlerts(BasePlayer player)
        {
            var ip = player.net?.connection?.ipaddress?.Split(':')[0] ?? "";

            SendToPanel("player.check_alerts", new
            {
                steam_id = player.UserIDString,
                ip,
                name = player.displayName,
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeSeconds()
            });
        }

        private DateTime ParseDuration(string duration)
        {
            if (string.IsNullOrEmpty(duration) || duration == "0" || duration.ToLower() == "permanent")
                return DateTime.MaxValue;

            var value = 0;
            if (int.TryParse(duration.TrimEnd('d', 'h', 'm', 's'), out value))
            {
                if (duration.EndsWith("d")) return DateTime.UtcNow.AddDays(value);
                if (duration.EndsWith("h")) return DateTime.UtcNow.AddHours(value);
                if (duration.EndsWith("m")) return DateTime.UtcNow.AddMinutes(value);
                if (duration.EndsWith("s")) return DateTime.UtcNow.AddSeconds(value);
            }

            return DateTime.UtcNow.AddDays(1);
        }

        private void SendReply(BasePlayer player, string message)
        {
            player.SendConsoleCommand("chat.add", 2, _config.ChatAvatarSteamId, message);
        }

        #endregion
    }
}
