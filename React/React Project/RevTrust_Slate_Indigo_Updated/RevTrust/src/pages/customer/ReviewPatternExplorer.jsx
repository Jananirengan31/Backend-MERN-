import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Workflow,
  Search,
  Sparkles,
  Copy,
  Clock,
  CalendarDays,
  AlertTriangle,
  MessageSquareQuote,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import RiskBadge from '../../components/reviews/RiskBadge';
import EmptyState from '../../components/ui/EmptyState';

const SIGNAL_DEFINITIONS = [
  {
    key: 'promotionalWording',
    label: 'Promotional Wording',
    matchPhrase: 'promotional phrasing',
    description: 'Reviews containing repetitive marketing hype phrases.',
    Icon: Sparkles,
  },
  {
    key: 'duplicateOrSimilarText',
    label: 'Duplicate Review Text',
    matchPhrase: 'identical normalized review wording',
    description: 'Exact same normalized wording repeated across reviews.',
    Icon: Copy,
  },
  {
    key: 'shortGenericFiveStar',
    label: 'Short 5-Star Reviews',
    matchPhrase: 'very short high-rating',
    description: 'Minimal-detail 5-star reviews under 18 characters.',
    Icon: Clock,
  },
  {
    key: 'dateCluster',
    label: 'Same-Date Clusters',
    matchPhrase: 'same-date review cluster',
    description: 'High concentration of reviews posted on the same date.',
    Icon: CalendarDays,
  },
  {
    key: 'sentimentMismatch',
    label: 'Sentiment Mismatch',
    matchPhrase: 'csv sentiment',
    description: 'Cases where CSV sentiment differs from numeric star rating.',
    Icon: AlertTriangle,
  },
];

export default function ReviewPatternExplorer() {
  const { analysisHistory = [] } = useReview() || {};
  const [selectedProductId, setSelectedProductId] = useState('all');
  const [selectedSignal, setSelectedSignal] = useState('all');

  const scopedProducts = useMemo(() => {
    if (selectedProductId === 'all') return analysisHistory;
    return analysisHistory.filter((h) => h.id === selectedProductId);
  }, [analysisHistory, selectedProductId]);

  const signalTotals = useMemo(() => {
    const totals = {
      promotionalWording: 0,
      duplicateOrSimilarText: 0,
      shortGenericFiveStar: 0,
      dateCluster: 0,
      sentimentMismatch: 0,
    };
    scopedProducts.forEach((p) => {
      const ind = p.summary?.indicatorSummary || {};
      Object.keys(totals).forEach((k) => {
        totals[k] += ind[k] || 0;
      });
    });
    return totals;
  }, [scopedProducts]);

  const evidenceList = useMemo(() => {
    const rows = [];
    scopedProducts.forEach((p) => {
      (p.evidenceReviews || []).forEach((rev) => {
        if (!rev.reasons?.length) return;
        if (selectedSignal !== 'all') {
          const def = SIGNAL_DEFINITIONS.find((d) => d.key === selectedSignal);
          if (
            def &&
            !rev.reasons.some((r) => r.toLowerCase().includes(def.matchPhrase))
          ) {
            return;
          }
        }
        rows.push({ ...rev, searchedProduct: p.productName, searchedMarketplace: p.marketplace });
      });
    });
    return rows;
  }, [scopedProducts, selectedSignal]);

  if (analysisHistory.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            PATTERN EXPLORER
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            Detected Review Patterns
          </h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Explore repeated wording, short 5-star spikes, and timing patterns found in the products you search.
          </p>
        </div>

        <EmptyState
          title="No searched product patterns yet"
          description="Run a product search in Product Analyzer to see live detected review patterns and real CSV evidence here."
        />

        <Link
          to="/customer/product-analyzer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#252D48]"
        >
          <Search size={17} /> Search a Product
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            LIVE SIGNAL EXPLORER
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            Pattern Explorer
          </h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Click any pattern card below to inspect matching CSV review examples from your searched products.
          </p>
        </div>

        <select
          value={selectedProductId}
          onChange={(e) => setSelectedProductId(e.target.value)}
          className="rounded-xl border border-[#DCE2F1] bg-white px-4 py-2.5 text-xs font-semibold text-[#252D48] outline-none"
        >
          <option value="all">All Searched Products ({analysisHistory.length})</option>
          {analysisHistory.map((h) => (
            <option key={h.id} value={h.id}>
              [{h.marketplace}] {h.productName}
            </option>
          ))}
        </select>
      </div>

      {/* Interactive Pattern Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {SIGNAL_DEFINITIONS.map(({ key, label, description, Icon }) => {
          const active = selectedSignal === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedSignal(active ? 'all' : key)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-[#46558B] bg-[#46558B] text-white shadow-md'
                  : 'border-[#E1E6F1] bg-white hover:border-[#7185C1]'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon size={18} className={active ? 'text-white' : 'text-[#46558B]'} />
                <span className={`text-xl font-bold ${active ? 'text-white' : 'text-[#202744]'}`}>
                  {signalTotals[key]}
                </span>
              </div>
              <p className={`mt-3 text-xs font-bold ${active ? 'text-white' : 'text-[#252D48]'}`}>
                {label}
              </p>
              <p className={`mt-1 text-[11px] leading-4 ${active ? 'text-white/80' : 'text-[#78829A]'}`}>
                {description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Real Evidence Panel */}
      <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Workflow size={18} className="text-[#46558B]" />
            <h2 className="font-bold text-[#252D48]">
              Matching CSV Review Evidence ({evidenceList.length})
            </h2>
          </div>
          {selectedSignal !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedSignal('all')}
              className="text-xs font-semibold text-[#46558B] hover:underline"
            >
              Show all signals
            </button>
          )}
        </div>

        {evidenceList.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#78829A]">
            No reviews triggered this pattern in the selected product search.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {evidenceList.slice(0, 12).map((rev, idx) => (
              <div
                key={`${rev.id}-${idx}`}
                className="rounded-xl border border-[#EEF1F8] bg-[#FAFBFD] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#202744]">
                      {rev.reviewer} · {rev.rating}/5
                    </p>
                    <p className="text-[11px] text-[#78829A]">
                      {rev.searchedMarketplace} · {rev.searchedProduct}
                    </p>
                  </div>
                  <RiskBadge score={rev.riskScore} />
                </div>

                <p className="text-xs leading-5 text-[#4C5675] flex gap-2">
                  <MessageSquareQuote size={14} className="shrink-0 text-[#46558B] mt-0.5" />
                  <span>{rev.comment.slice(0, 180)}{rev.comment.length > 180 ? '...' : ''}</span>
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {rev.reasons.map((reason, rIdx) => (
                    <span
                      key={rIdx}
                      className="rounded-full bg-[#E9ECF8] px-2.5 py-0.5 text-[10px] font-semibold text-[#46558B]"
                    >
                      {reason}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
