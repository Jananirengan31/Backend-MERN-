import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GitCompareArrows,
  Star,
  Search,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Scale,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import EmptyState from '../../components/ui/EmptyState';

function ComparisonColumn({ item, label, onSelect, options, selectedId }) {
  if (!item) {
    return (
      <div className="rounded-2xl border border-dashed border-[#DCE2F1] bg-white p-6 text-center">
        <p className="text-sm font-semibold text-[#252D48]">{label}</p>
        <p className="mt-1 text-xs text-[#78829A]">
          Search another product in Product Analyzer to compare side-by-side.
        </p>
      </div>
    );
  }

  const s = item.summary;
  const posPct = s.totalReviews ? Math.round((s.sentimentCounts.positive / s.totalReviews) * 100) : 0;
  const neuPct = s.totalReviews ? Math.round((s.sentimentCounts.neutral / s.totalReviews) * 100) : 0;
  const negPct = s.totalReviews ? Math.round((s.sentimentCounts.negative / s.totalReviews) * 100) : 0;
  const flagPct = s.totalReviews ? Math.round((s.flaggedCount / s.totalReviews) * 100) : 0;
  const verPct =
    s.verifiedPurchase?.available && s.totalReviews
      ? Math.round((s.verifiedPurchase.verifiedCount / s.totalReviews) * 100)
      : null;

  const statusPill =
    s.overallStatus === 'High Alert'
      ? 'bg-[#FFE2E4] text-[#DC5264]'
      : s.overallStatus === 'Needs Review'
      ? 'bg-[#FFE9D9] text-[#E88B32]'
      : 'bg-[#DDF5EE] text-[#159B73]';

  return (
    <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#46558B]">{label}</span>
        <span className="rounded-full bg-[#F5F6FA] px-3 py-1 text-xs font-semibold text-[#252D48]">
          {item.marketplace}
        </span>
      </div>

      <select
        value={selectedId}
        onChange={(e) => onSelect(e.target.value)}
        className="w-full rounded-xl border border-[#DCE2F1] bg-[#FAFBFD] px-3 py-2.5 text-sm font-semibold text-[#202744] outline-none focus:border-[#46558B]"
      >
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            [{opt.marketplace}] {opt.productName}
          </option>
        ))}
      </select>

      <div className="flex items-center justify-between border-b border-[#EEF1F8] pb-4">
        <div className="flex items-center gap-2">
          <Star size={20} className="fill-[#E8A33E] text-[#E8A33E]" />
          <span className="text-2xl font-bold text-[#202744]">{s.averageRating}</span>
          <span className="text-xs text-[#78829A]">/ 5 ({s.totalReviews} reviews)</span>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusPill}`}>
          {s.overallStatus}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-[#69748F]">
          <span>Sentiment Split</span>
          <span>{posPct}% Pos · {neuPct}% Neu · {negPct}% Neg</span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#EEF1F8]">
          <div className="bg-[#159B73]" style={{ width: `${posPct}%` }} />
          <div className="bg-[#E88B32]" style={{ width: `${neuPct}%` }} />
          <div className="bg-[#DC5264]" style={{ width: `${negPct}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-[#F5F6FA] p-3">
          <p className="text-[#69748F]">Flagged Rate</p>
          <p className="mt-1 text-lg font-bold text-[#202744]">{flagPct}%</p>
          <p className="text-[11px] text-[#78829A]">{s.flaggedCount} flagged</p>
        </div>
        <div className="rounded-xl bg-[#F5F6FA] p-3">
          <p className="text-[#69748F]">Verified Purchases</p>
          <p className="mt-1 text-lg font-bold text-[#202744]">
            {verPct !== null ? `${verPct}%` : 'Not in CSV'}
          </p>
          <p className="text-[11px] text-[#78829A]">
            {verPct !== null ? `${s.verifiedPurchase.verifiedCount} verified` : 'Column unavailable'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MarketplaceComparison() {
  const { analysisHistory = [] } = useReview() || {};
  const [leftId, setLeftId] = useState('');
  const [rightId, setRightId] = useState('');

  const effectiveLeftId = leftId || analysisHistory[0]?.id || '';
  const effectiveRightId =
    rightId ||
    analysisHistory.find((h) => h.id !== effectiveLeftId && h.marketplace !== analysisHistory[0]?.marketplace)?.id ||
    analysisHistory[1]?.id ||
    '';

  const leftItem = useMemo(
    () => analysisHistory.find((h) => h.id === effectiveLeftId) || null,
    [analysisHistory, effectiveLeftId]
  );
  const rightItem = useMemo(
    () => analysisHistory.find((h) => h.id === effectiveRightId) || null,
    [analysisHistory, effectiveRightId]
  );

  if (analysisHistory.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            MARKETPLACE COMPARISON
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            Compare Your Searched Products
          </h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Compare ratings, sentiment, verified purchases, and suspicious indicators side-by-side across products you analyze.
          </p>
        </div>

        <EmptyState
          title="No searched products to compare yet"
          description="Analyze at least one Amazon or Flipkart product in Product Analyzer, and it will appear here in real time."
        />

        <Link
          to="/customer/product-analyzer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#252D48]"
        >
          <Search size={17} /> Go to Product Analyzer
        </Link>
      </div>
    );
  }

  const ratingDiff =
    leftItem && rightItem
      ? Number((leftItem.summary.averageRating - rightItem.summary.averageRating).toFixed(2))
      : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            SIDE-BY-SIDE COMPARISON
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            Marketplace Comparison
          </h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Comparing {analysisHistory.length} real product search(es) from your session.
          </p>
        </div>

        <Link
          to="/customer/product-analyzer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#252D48]"
        >
          Analyze Another Product <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ComparisonColumn
          label="Product A"
          item={leftItem}
          options={analysisHistory}
          selectedId={effectiveLeftId}
          onSelect={setLeftId}
        />
        <ComparisonColumn
          label="Product B"
          item={rightItem}
          options={analysisHistory}
          selectedId={effectiveRightId}
          onSelect={setRightId}
        />
      </div>

      {leftItem && rightItem && (
        <div className="rounded-2xl border border-[#DCE2F1] bg-[#E9ECF8] p-5 flex items-start gap-3">
          <Scale size={20} className="text-[#46558B] shrink-0 mt-0.5" />
          <div className="text-sm text-[#252D48] space-y-1">
            <p className="font-bold flex items-center gap-2">
              <GitCompareArrows size={16} /> Quick Takeaway
            </p>
            <p>
              {ratingDiff === 0
                ? `Both products share the same average rating (${leftItem.summary.averageRating}/5).`
                : ratingDiff > 0
                ? `${leftItem.productName} (${leftItem.marketplace}) leads by +${ratingDiff} stars over ${rightItem.productName} (${rightItem.marketplace}).`
                : `${rightItem.productName} (${rightItem.marketplace}) leads by +${Math.abs(ratingDiff)} stars over ${leftItem.productName} (${leftItem.marketplace}).`}
            </p>
            <p className="text-xs text-[#4C5675] flex items-center gap-1.5">
              {leftItem.summary.flaggedCount <= rightItem.summary.flaggedCount ? (
                <CheckCircle2 size={14} className="text-[#159B73]" />
              ) : (
                <AlertTriangle size={14} className="text-[#E88B32]" />
              )}
              Flagged indicators: {leftItem.productName} ({leftItem.summary.flaggedCount}) vs {rightItem.productName} ({rightItem.summary.flaggedCount}).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
