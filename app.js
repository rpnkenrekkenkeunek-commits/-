// ============================
// Sample Data
// ============================
const players = [
    { name: 'ShadowHunter', steamId: '76561198045678901', ping: 23, time: '4ч 12м', avatar: 'shadow' },
    { name: 'RustLord2026', steamId: '76561198123456789', ping: 45, time: '2ч 34м', avatar: 'lord' },
    { name: 'NightWolf_RU', steamId: '76561198234567890', ping: 67, time: '6ч 01м', avatar: 'wolf' },
    { name: 'xXDestroyerXx', steamId: '76561198345678901', ping: 112, time: '1ч 15м', avatar: 'destroyer' },
    { name: 'peaceful_farmer', steamId: '76561198456789012', ping: 34, time: '8ч 44м', avatar: 'farmer' },
    { name: 'AK47_Master', steamId: '76561198567890123', ping: 89, time: '3ч 22м', avatar: 'ak47' },
    { name: 'BaseBuilder_Pro', steamId: '76561198678901234', ping: 28, time: '5ч 50м', avatar: 'builder' },
    { name: 'SnipeElite', steamId: '76561198789012345', ping: 156, time: '0ч 45м', avatar: 'sniper' },
    { name: 'CraftMaster', steamId: '76561198890123456', ping: 41, time: '7ч 18м', avatar: 'craft' },
    { name: 'RoamKing', steamId: '76561198901234567', ping: 52, time: '2ч 03м', avatar: 'roam' },
    { name: 'ZerG_Rush', steamId: '76561199012345678', ping: 78, time: '4ч 56м', avatar: 'zerg' },
    { name: 'SoloPlayer42', steamId: '76561199123456789', ping: 19, time: '9ч 30м', avatar: 'solo' },
];

const consoleMessages = [
    { time: '10:04:12', msg: 'Server startup complete. Running version 2026.4.28.1', type: 'system' },
    { time: '10:04:15', msg: 'Oxide/uMod loaded: 24 plugins initialized', type: 'success' },
    { time: '10:05:01', msg: 'ShadowHunter (76561198045678901) connected from 185.12.xx.xx', type: 'info' },
    { time: '10:05:33', msg: '[CHAT] ShadowHunter: gg всем, го рейд?', type: 'chat' },
    { time: '10:06:12', msg: 'WARNING: High entity count: 245,892 / 300,000', type: 'warning' },
    { time: '10:07:45', msg: 'RustLord2026 (76561198123456789) connected from 92.38.xx.xx', type: 'info' },
    { time: '10:08:02', msg: 'Auto-save initiated... 2.4s', type: 'system' },
    { time: '10:08:04', msg: 'World saved successfully (245,892 entities)', type: 'success' },
    { time: '10:09:15', msg: '[CHAT] RustLord2026: кто хочет в тиму?', type: 'chat' },
    { time: '10:10:22', msg: 'NightWolf_RU killed peaceful_farmer with AK47', type: 'info' },
    { time: '10:10:45', msg: 'ERROR: Plugin "AutoDoor" threw exception in OnDoorOpened', type: 'error' },
    { time: '10:11:30', msg: 'xXDestroyerXx (76561198345678901) connected from 45.89.xx.xx', type: 'info' },
    { time: '10:12:01', msg: '[ANTI-CHEAT] Suspicious activity detected: xXDestroyerXx (speed)', type: 'warning' },
    { time: '10:12:15', msg: '> server.writecfg', type: 'command' },
    { time: '10:12:16', msg: 'Config saved to server.cfg', type: 'success' },
    { time: '10:13:00', msg: 'Airdrop called at position (1245, 50, -892)', type: 'system' },
    { time: '10:14:22', msg: 'peaceful_farmer killed NightWolf_RU with Compound Bow (revenge)', type: 'info' },
    { time: '10:15:05', msg: '[CHAT] peaceful_farmer: месть сладка 😈', type: 'chat' },
];

// ============================
// Render Player Table
// ============================
function renderPlayers(filter = '') {
    const tbody = document.getElementById('player-tbody');
    const filtered = players.filter(p =>
        p.name.toLowerCase().includes(filter.toLowerCase()) ||
        p.steamId.includes(filter)
    );

    tbody.innerHTML = filtered.map(player => {
        let pingClass = 'good';
        if (player.ping > 100) pingClass = 'bad';
        else if (player.ping > 60) pingClass = 'medium';

        return `
            <tr>
                <td>
                    <div class="player-info">
                        <div class="player-avatar">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${player.avatar}" alt="${player.name}">
                        </div>
                        <span class="player-name">${player.name}</span>
                    </div>
                </td>
                <td><span class="steam-id">${player.steamId}</span></td>
                <td><span class="ping ${pingClass}">${player.ping} мс</span></td>
                <td><span class="playtime">${player.time}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn kick" title="Кик" onclick="handleAction('kick', '${player.name}')">
                            <i class="fas fa-right-from-bracket"></i>
                        </button>
                        <button class="action-btn ban" title="Бан" onclick="handleAction('ban', '${player.name}')">
                            <i class="fas fa-gavel"></i>
                        </button>
                        <button class="action-btn teleport" title="Телепорт" onclick="handleAction('teleport', '${player.name}')">
                            <i class="fas fa-location-crosshairs"></i>
                        </button>
                        <button class="action-btn inventory" title="Инвентарь" onclick="handleAction('inventory', '${player.name}')">
                            <i class="fas fa-box-open"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// ============================
// Render Console
// ============================
function renderConsole(messages) {
    const output = document.getElementById('console-output');
    output.innerHTML = messages.map(m => `
        <div class="console-line">
            <span class="console-time">[${m.time}]</span>
            <span class="console-msg ${m.type}">${escapeHtml(m.msg)}</span>
        </div>
    `).join('');
    output.scrollTop = output.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function addConsoleMessage(msg, type = 'info') {
    const now = new Date();
    const time = now.toTimeString().slice(0, 8);
    consoleMessages.push({ time, msg, type });
    renderConsole(consoleMessages);
}

// ============================
// Action Handlers
// ============================
function handleAction(action, playerName) {
    const actions = {
        kick: { msg: `Кикнут игрок: ${playerName}`, type: 'warning', cmd: `kick "${playerName}"` },
        ban: { msg: `Забанен игрок: ${playerName}`, type: 'error', cmd: `ban "${playerName}" "Admin ban"` },
        teleport: { msg: `Телепорт к игроку: ${playerName}`, type: 'system', cmd: `teleport admin "${playerName}"` },
        inventory: { msg: `Просмотр инвентаря: ${playerName}`, type: 'info', cmd: `viewinv "${playerName}"` },
    };

    const a = actions[action];
    if (a) {
        addConsoleMessage(`> ${a.cmd}`, 'command');
        setTimeout(() => addConsoleMessage(a.msg, a.type), 300);
    }
}

// ============================
// Console Input
// ============================
function handleConsoleInput() {
    const input = document.getElementById('console-input');
    const cmd = input.value.trim();
    if (!cmd) return;

    addConsoleMessage(`> ${cmd}`, 'command');
    input.value = '';

    setTimeout(() => {
        const responses = {
            'help': 'Available commands: status, players, kick, ban, unban, say, server.writecfg, quit',
            'status': `Server: RustWorld #1 | Players: 127/200 | FPS: 58.4 | Uptime: 3d 14h 27m`,
            'players': `Online: 127 players | Queued: 3 | Joining: 2`,
            'server.writecfg': 'Config saved to server.cfg',
        };

        const response = responses[cmd.toLowerCase()] || `Unknown command: "${cmd}". Type "help" for available commands.`;
        const type = responses[cmd.toLowerCase()] ? 'success' : 'error';
        addConsoleMessage(response, type);
    }, 200);
}

document.getElementById('console-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleConsoleInput();
});

document.getElementById('console-send').addEventListener('click', handleConsoleInput);

// ============================
// Console Controls
// ============================
document.getElementById('console-clear').addEventListener('click', () => {
    consoleMessages.length = 0;
    document.getElementById('console-output').innerHTML = '';
    addConsoleMessage('Console cleared', 'system');
});

document.getElementById('console-scroll-bottom').addEventListener('click', () => {
    const output = document.getElementById('console-output');
    output.scrollTop = output.scrollHeight;
});

// ============================
// Search
// ============================
document.getElementById('player-search').addEventListener('input', (e) => {
    renderPlayers(e.target.value);
});

// ============================
// Navigation
// ============================
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        document.querySelector('.page-title').textContent = item.querySelector('span').textContent;
    });
});

// ============================
// Live Metric Simulation
// ============================
function simulateMetrics() {
    const playersEl = document.getElementById('players-online');
    const fpsEl = document.getElementById('server-fps');
    const cpuEl = document.getElementById('cpu-usage');
    const ramEl = document.getElementById('ram-usage');

    let currentPlayers = 127;
    let currentFps = 58.4;
    let currentCpu = 42;
    let currentRam = 6.2;

    setInterval(() => {
        currentPlayers = Math.max(80, Math.min(200, currentPlayers + Math.floor(Math.random() * 5 - 2)));
        currentFps = Math.max(20, Math.min(60, currentFps + (Math.random() * 2 - 1))).toFixed(1);
        currentCpu = Math.max(15, Math.min(95, currentCpu + Math.floor(Math.random() * 6 - 3)));
        currentRam = Math.max(4, Math.min(15, currentRam + (Math.random() * 0.4 - 0.2))).toFixed(1);

        playersEl.textContent = currentPlayers;
        fpsEl.textContent = currentFps;
        cpuEl.textContent = currentCpu;
        ramEl.textContent = currentRam;

        document.querySelector('.players-bar').style.width = `${(currentPlayers / 200) * 100}%`;
        document.querySelector('.fps-bar').style.width = `${(currentFps / 60) * 100}%`;
        document.querySelector('.cpu-bar').style.width = `${currentCpu}%`;
        document.querySelector('.ram-bar').style.width = `${(currentRam / 16) * 100}%`;
    }, 3000);
}

// ============================
// Simulated Console Feed
// ============================
function simulateConsoleFeed() {
    const events = [
        { msg: () => `${randomPlayer()} killed ${randomPlayer()} with ${randomWeapon()}`, type: 'info' },
        { msg: () => `[CHAT] ${randomPlayer()}: ${randomChat()}`, type: 'chat' },
        { msg: () => `${randomPlayer()} (${randomSteamId()}) connected from ${randomIp()}`, type: 'info' },
        { msg: () => `${randomPlayer()} disconnected (timeout)`, type: 'warning' },
        { msg: () => `Auto-save initiated... ${(Math.random() * 3 + 1).toFixed(1)}s`, type: 'system' },
        { msg: () => `Airdrop called at position (${rnd(2000)}, ${rnd(100)}, ${rnd(2000) - 1000})`, type: 'system' },
        { msg: () => `Bradley APC destroyed by ${randomPlayer()}`, type: 'info' },
        { msg: () => `Helicopter patrol spawned`, type: 'system' },
    ];

    setInterval(() => {
        const event = events[Math.floor(Math.random() * events.length)];
        addConsoleMessage(event.msg(), event.type);
    }, 5000 + Math.random() * 8000);
}

function randomPlayer() {
    return players[Math.floor(Math.random() * players.length)].name;
}

function randomWeapon() {
    const weapons = ['AK47', 'LR-300', 'MP5A4', 'Thompson', 'Custom SMG', 'Bolt Action', 'Compound Bow', 'Eoka Pistol', 'Rock'];
    return weapons[Math.floor(Math.random() * weapons.length)];
}

function randomChat() {
    const msgs = ['gg', 'где мой лут??', 'кто стрелял?', 'го трейд', 'рейд через 10 мин', 'есть сера?', 'нужна тима', 'lol', 'бежим к радтауну'];
    return msgs[Math.floor(Math.random() * msgs.length)];
}

function randomSteamId() {
    return '7656119' + Math.floor(Math.random() * 9000000000 + 1000000000);
}

function randomIp() {
    return `${rnd(255)}.${rnd(255)}.xx.xx`;
}

function rnd(max) {
    return Math.floor(Math.random() * max);
}

// ============================
// Uptime Counter
// ============================
function updateUptime() {
    let totalMinutes = 3 * 24 * 60 + 14 * 60 + 27;
    const uptimeEl = document.getElementById('uptime');

    setInterval(() => {
        totalMinutes++;
        const d = Math.floor(totalMinutes / (24 * 60));
        const h = Math.floor((totalMinutes % (24 * 60)) / 60);
        const m = totalMinutes % 60;
        uptimeEl.textContent = `${d}д ${h}ч ${m}м`;
    }, 60000);
}

// ============================
// Init
// ============================
document.addEventListener('DOMContentLoaded', () => {
    renderPlayers();
    renderConsole(consoleMessages);
    simulateMetrics();
    simulateConsoleFeed();
    updateUptime();
});
