export default function SentimentChart({
  sentiment = null,
  totalReviews = 0,
  sentimentSource = 'calculated',
}) {
  if (!sentiment || !totalReviews) {
    return (
      <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5">
        <h3 className="font-semibold text-[#252D48]">Sentiment breakdown</h3>
        <p className="mt-2 text-sm text-[#78829A]">
          Sentiment distribution will appear after reviews are analyzed.
        </p>
      </div>
    );
  }

  const rows = [
    { label: 'Positive', count: sentiment.positive || 0, bar: 'bg-[#159B73]', badge: 'text-[#159B73]' },
    { label: 'Neutral', count: sentiment.neutral || 0, bar: 'bg-[#E88B32]', badge: 'text-[#E88B32]' },
    { label: 'Negative', count: sentiment.negative || 0, bar: 'bg-[#DC5264]', badge: 'text-[#DC5264]' },
  ];

  const sourceLabel =
    sentimentSource === 'csv'
      ? 'CSV Sentiment'
      : sentimentSource === 'mixed'
      ? 'CSV + Calculated'
      : 'Calculated (Rating)';

  return (
    <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-[#252D48]">Sentiment Breakdown</h3>
        <span className="rounded-full bg-[#F5F6FA] px-2.5 py-1 text-[11px] font-medium text-[#69748F]">
          {sourceLabel}
        </span>
      </div>
      <div className="mt-4 space-y-4">
        {rows.map((item) => {
          const pct = totalReviews ? Math.round((item.count / totalReviews) * 100) : 0;
          return (
            <div key={item.label} className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className={`font-semibold ${item.badge}`}>{item.label}</span>
                <span className="text-[#69748F]">
                  {item.count} reviews ({pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEF1F8]">
                <div
                  className={`h-full rounded-full ${item.bar} transition-all`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
