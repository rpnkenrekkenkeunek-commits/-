import { reviews } from "@/lib/data";

export function Reviews() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What our users say</h2>
          <p className="text-text-secondary text-lg">Real feedback from real server administrators</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-bg-card border border-border backdrop-blur-xl hover:border-border-hover transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-bg-secondary flex items-center justify-center text-sm font-bold text-accent-blue">
                  {review.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">{review.project}</div>
                  <div className="text-xs text-text-muted">{review.slug}</div>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
