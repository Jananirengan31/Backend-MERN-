import { Star } from 'lucide-react';

export default function RatingChart({ distribution = null, totalReviews = 0 }) {
  if (!distribution || !totalReviews) {
    return (
      <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5">
        <h3 className="font-semibold text-[#252D48]">Rating breakdown</h3>
        <p className="mt-2 text-sm text-[#78829A]">
          Rating distribution will appear after reviews are analyzed.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-[#252D48]">Rating Distribution</h3>
        <span className="rounded-full bg-[#F5F6FA] px-2.5 py-1 text-[11px] font-medium text-[#69748F]">
          CSV Field
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = distribution[star] || 0;
          const pct = totalReviews ? Math.round((count / totalReviews) * 100) : 0;
          return (
            <div key={star} className="flex items-center gap-3 text-xs">
              <span className="flex w-10 items-center gap-1 font-semibold text-[#202744]">
                {star}
                <Star size={12} className="fill-[#E8A33E] text-[#E8A33E]" />
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#EEF1F8]">
                <div
                  className="h-full rounded-full bg-[#46558B] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-16 text-right text-[#69748F]">
                {count} ({pct}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
