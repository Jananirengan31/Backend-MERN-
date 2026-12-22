import { BarChart3, Search, Star, ShieldAlert } from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import StatCard from '../../components/dashboard/StatCard';
import EmptyState from '../../components/ui/EmptyState';

export default function SystemAnalytics() {
  const { analysisHistory = [], investigations = [] } = useReview() || {};

  if (analysisHistory.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            REAL-TIME METRICS
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">System Analytics</h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Live metrics computed strictly from products searched in Product Analyzer.
          </p>
        </div>
        <EmptyState
          title="No search analytics available yet"
          description="Search products in Product Analyzer to generate live marketplace, sentiment, and signal analytics."
        />
      </div>
    );
  }

  const totalSearches = analysisHistory.length;
  const amazonCount = analysisHistory.filter((h) => h.marketplace === 'Amazon').length;
  const flipkartCount = analysisHistory.filter((h) => h.marketplace === 'Flipkart').length;
  const totalReviews = analysisHistory.reduce((s, h) => s + (h.summary?.totalReviews || 0), 0);
  const totalFlagged = analysisHistory.reduce((s, h) => s + (h.summary?.flaggedCount || 0), 0);
  const avgRatingAll = Number(
    (
      analysisHistory.reduce((s, h) => s + (h.summary?.averageRating || 0), 0) /
      totalSearches
    ).toFixed(2)
  );

  const statusCounts = {
    Trusted: analysisHistory.filter((h) => h.summary?.overallStatus === 'Trusted').length,
    'Needs Review': analysisHistory.filter((h) => h.summary?.overallStatus === 'Needs Review').length,
    'High Alert': analysisHistory.filter((h) => h.summary?.overallStatus === 'High Alert').length,
  };

  const signalTotals = analysisHistory.reduce(
    (acc, h) => {
      const ind = h.summary?.indicatorSummary || {};
      acc.promotionalWording += ind.promotionalWording || 0;
      acc.duplicateOrSimilarText += ind.duplicateOrSimilarText || 0;
      acc.shortGenericFiveStar += ind.shortGenericFiveStar || 0;
      acc.dateCluster += ind.dateCluster || 0;
      return acc;
    },
    { promotionalWording: 0, duplicateOrSimilarText: 0, shortGenericFiveStar: 0, dateCluster: 0 }
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
          REAL-TIME SYSTEM ANALYTICS
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#252D48]">System Analytics</h1>
        <p className="mt-2 text-sm text-[#69748F]">
          Aggregated live metrics across {totalSearches} searched product(s) and {investigations.length} investigation(s).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Products Searched"
          value={totalSearches}
          description={`Amazon: ${amazonCount} · Flipkart: ${flipkartCount}`}
          icon={Search}
        />
        <StatCard
          title="Reviews Evaluated"
          value={totalReviews}
          description="Across all searched products"
          icon={BarChart3}
        />
        <StatCard
          title="Average Product Rating"
          value={`${avgRatingAll} / 5`}
          description="Mean across searched items"
          icon={Star}
        />
        <StatCard
          title="Flagged Reviews"
          value={totalFlagged}
          description={`${totalReviews ? Math.round((totalFlagged / totalReviews) * 100) : 0}% indicator rate`}
          icon={ShieldAlert}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-[#252D48]">Marketplace &amp; Trust Distribution</h2>
          <div className="space-y-3 text-xs">
            {[
              ['Amazon Searches', amazonCount, 'bg-[#46558B]'],
              ['Flipkart Searches', flipkartCount, 'bg-[#7185C1]'],
            ].map(([label, val, color]) => {
              const pct = totalSearches ? Math.round((val / totalSearches) * 100) : 0;
              return (
                <div key={label} className="space-y-1">
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#252D48]">{label}</span>
                    <span className="text-[#69748F]">{val} ({pct}%)</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#EEF1F8] overflow-hidden">
                    <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-[#EEF1F8] text-center text-xs">
            <div className="rounded-xl bg-[#DDF5EE] p-3">
              <p className="text-lg font-bold text-[#159B73]">{statusCounts.Trusted}</p>
              <p className="text-[#344263]">Trusted</p>
            </div>
            <div className="rounded-xl bg-[#FFE9D9] p-3">
              <p className="text-lg font-bold text-[#E88B32]">{statusCounts['Needs Review']}</p>
              <p className="text-[#344263]">Needs Review</p>
            </div>
            <div className="rounded-xl bg-[#FFE2E4] p-3">
              <p className="text-lg font-bold text-[#DC5264]">{statusCounts['High Alert']}</p>
              <p className="text-[#344263]">High Alert</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-[#252D48]">Detected Signals Across Searches</h2>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#F5F6FA] p-4">
              <p className="text-[#69748F]">Promotional Wording</p>
              <p className="mt-1 text-2xl font-bold text-[#202744]">{signalTotals.promotionalWording}</p>
            </div>
            <div className="rounded-xl bg-[#F5F6FA] p-4">
              <p className="text-[#69748F]">Duplicate Text</p>
              <p className="mt-1 text-2xl font-bold text-[#202744]">{signalTotals.duplicateOrSimilarText}</p>
            </div>
            <div className="rounded-xl bg-[#F5F6FA] p-4">
              <p className="text-[#69748F]">Short 5-Star Reviews</p>
              <p className="mt-1 text-2xl font-bold text-[#202744]">{signalTotals.shortGenericFiveStar}</p>
            </div>
            <div className="rounded-xl bg-[#F5F6FA] p-4">
              <p className="text-[#69748F]">Same-Date Clusters</p>
              <p className="mt-1 text-2xl font-bold text-[#202744]">{signalTotals.dateCluster}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
