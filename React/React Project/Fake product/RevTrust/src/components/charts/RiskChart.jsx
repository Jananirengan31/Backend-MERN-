export default function RiskChart({ riskCounts = null, totalReviews = 0 }) {
  if (!riskCounts || !totalReviews) {
    return (
      <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5">
        <h3 className="font-semibold text-[#252D48]">Risk breakdown</h3>
        <p className="mt-2 text-sm text-[#78829A]">
          Risk distribution will appear after reviews are analyzed.
        </p>
      </div>
    );
  }

  const rows = [
    { label: 'Low Risk', count: riskCounts.low || 0, bar: 'bg-[#159B73]', text: 'text-[#159B73]' },
    { label: 'Medium Risk', count: riskCounts.medium || 0, bar: 'bg-[#E88B32]', text: 'text-[#E88B32]' },
    { label: 'High Risk', count: riskCounts.high || 0, bar: 'bg-[#DC5264]', text: 'text-[#DC5264]' },
  ];

  return (
    <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-[#252D48]">Suspicious Signal Risk</h3>
        <span className="rounded-full bg-[#F5F6FA] px-2.5 py-1 text-[11px] font-medium text-[#69748F]">
          Calculated
        </span>
      </div>
      <div className="mt-4 space-y-4">
        {rows.map((item) => {
          const pct = totalReviews ? Math.round((item.count / totalReviews) * 100) : 0;
          return (
            <div key={item.label} className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className={`font-semibold ${item.text}`}>{item.label}</span>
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
