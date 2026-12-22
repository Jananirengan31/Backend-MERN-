import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  History,
  Search,
  Star,
  Trash2,
  BrainCircuit,
  Bot,
  Loader2,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import { analyzeProductFromDataset } from '../../services/reviewService';
import EmptyState from '../../components/ui/EmptyState';

export default function AnalysisHistory() {
  const {
    analysisHistory = [],
    clearHistory,
    setCurrentAnalysis,
    setItems,
  } = useReview() || {};
  const [query, setQuery] = useState('');
  const [marketplaceFilter, setMarketplaceFilter] = useState('All');
  const [loadingId, setLoadingId] = useState(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return analysisHistory.filter((item) => {
      const matchesMp =
        marketplaceFilter === 'All' || item.marketplace === marketplaceFilter;
      const q = query.trim().toLowerCase();
      const matchesText =
        !q ||
        item.productName.toLowerCase().includes(q) ||
        (item.productId || '').toLowerCase().includes(q);
      return matchesMp && matchesText;
    });
  }, [analysisHistory, query, marketplaceFilter]);

  const openAnalysis = async (entry, targetRoute) => {
    setLoadingId(entry.id);
    try {
      const res = await analyzeProductFromDataset({
        marketplace: entry.marketplace,
        query: entry.query || entry.productName,
        category: entry.category,
      });
      if (res.status === 'success') {
        setCurrentAnalysis?.(res);
        setItems?.(res.reviews);
        navigate(targetRoute);
      }
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            SEARCHED PRODUCTS TIMELINE
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">Analysis History</h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Only products you searched and analyzed are recorded here in real time.
          </p>
        </div>

        {analysisHistory.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
          >
            <Trash2 size={15} /> Clear History
          </button>
        )}
      </div>

      {analysisHistory.length === 0 ? (
        <div className="space-y-5">
          <EmptyState
            title="Your search history is empty"
            description="Search a product in Product Analyzer to build your real-time analysis history."
          />
          <Link
            to="/customer/product-analyzer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#252D48]"
          >
            <Search size={17} /> Go to Product Analyzer
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E1E6F1] bg-white p-4">
            <div className="flex items-center gap-2 rounded-xl border border-[#DCE2F1] px-3 py-2 flex-1 min-w-[220px]">
              <Search size={16} className="text-[#78829A]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter your searched products..."
                className="w-full text-sm outline-none"
              />
            </div>

            <div className="flex gap-2">
              {['All', 'Amazon', 'Flipkart'].map((mp) => (
                <button
                  key={mp}
                  type="button"
                  onClick={() => setMarketplaceFilter(mp)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    marketplaceFilter === mp
                      ? 'bg-[#46558B] text-white'
                      : 'border border-[#DCE2F1] text-[#69748F] hover:text-[#252D48]'
                  }`}
                >
                  {mp}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((entry) => {
              const s = entry.summary;
              const statusStyle =
                s.overallStatus === 'High Alert'
                  ? 'bg-[#FFE2E4] text-[#DC5264]'
                  : s.overallStatus === 'Needs Review'
                  ? 'bg-[#FFE9D9] text-[#E88B32]'
                  : 'bg-[#DDF5EE] text-[#159B73]';

              return (
                <div
                  key={entry.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E1E6F1] bg-white p-5 shadow-sm"
                >
                  <div className="space-y-1.5 min-w-[240px] flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#E9ECF8] px-2.5 py-0.5 text-[11px] font-bold text-[#46558B]">
                        {entry.marketplace}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${statusStyle}`}>
                        {s.overallStatus}
                      </span>
                      <span className="text-[11px] text-[#929BB0] inline-flex items-center gap-1">
                        <History size={12} /> {new Date(entry.analyzedAt).toLocaleString()}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#252D48]">{entry.productName}</h3>
                    <p className="text-xs text-[#69748F] flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#202744]">
                        <Star size={13} className="fill-[#E8A33E] text-[#E8A33E]" /> {s.averageRating}/5
                      </span>
                      <span>{s.totalReviews} matching CSV reviews</span>
                      <span>{s.flaggedCount} flagged indicator(s)</span>
                      {entry.productId && <span className="font-mono">ID: {entry.productId}</span>}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={loadingId === entry.id}
                      onClick={() => openAnalysis(entry, '/customer/review-intelligence')}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#46558B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#252D48] disabled:opacity-60"
                    >
                      {loadingId === entry.id ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <BrainCircuit size={14} />
                      )}
                      Review Intelligence
                    </button>
                    <button
                      type="button"
                      disabled={loadingId === entry.id}
                      onClick={() => openAnalysis(entry, '/customer/ai-assistant')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2F1] bg-white px-3.5 py-2 text-xs font-semibold text-[#46558B] hover:bg-[#F5F6FA]"
                    >
                      <Bot size={14} /> AI Assistant
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
