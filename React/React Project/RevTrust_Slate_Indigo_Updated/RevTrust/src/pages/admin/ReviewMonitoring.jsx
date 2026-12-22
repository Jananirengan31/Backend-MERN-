import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  Search,
  ArrowRight,
  Star,
  FileSearch,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import RiskBadge from '../../components/reviews/RiskBadge';
import EmptyState from '../../components/ui/EmptyState';

export default function ReviewMonitoring() {
  const {
    analysisHistory = [],
    openInvestigationForProduct,
  } = useReview() || {};
  const [marketplaceFilter, setMarketplaceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    return analysisHistory.filter((item) => {
      const mpOk = marketplaceFilter === 'All' || item.marketplace === marketplaceFilter;
      const stOk = statusFilter === 'All' || item.summary.overallStatus === statusFilter;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        item.productName.toLowerCase().includes(q) ||
        (item.productId || '').toLowerCase().includes(q);
      return mpOk && stOk && qOk;
    });
  }, [analysisHistory, marketplaceFilter, statusFilter, query]);

  const flaggedReviews = useMemo(() => {
    const list = [];
    filteredProducts.forEach((p) => {
      (p.evidenceReviews || []).forEach((rev) => {
        if (rev.riskScore >= 30) {
          list.push({ ...rev, searchedProduct: p.productName, searchedMarketplace: p.marketplace });
        }
      });
    });
    return list;
  }, [filteredProducts]);

  const handleInvestigate = (productEntry) => {
    const created = openInvestigationForProduct?.(productEntry);
    navigate('/moderator/details', { state: { caseId: created?.id } });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
          REAL-TIME DETECTION MONITOR
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
          Review Detection &amp; Monitoring
        </h1>
        <p className="mt-2 text-sm text-[#69748F]">
          Monitor searched products, risk statuses, and flagged CSV reviews in real time.
        </p>
      </div>

      {analysisHistory.length === 0 ? (
        <EmptyState
          title="No searched products to monitor yet"
          description="Once a user searches a product in Product Analyzer, its detection results and flagged reviews appear here automatically."
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E1E6F1] bg-white p-4">
            <div className="flex items-center gap-2 rounded-xl border border-[#DCE2F1] px-3 py-2 flex-1 min-w-[200px]">
              <Search size={16} className="text-[#78829A]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter monitored products..."
                className="w-full text-sm outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Amazon', 'Flipkart'].map((mp) => (
                <button
                  key={mp}
                  type="button"
                  onClick={() => setMarketplaceFilter(mp)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                    marketplaceFilter === mp
                      ? 'bg-[#46558B] text-white'
                      : 'border border-[#DCE2F1] text-[#69748F]'
                  }`}
                >
                  {mp}
                </button>
              ))}
              {['All', 'High Alert', 'Needs Review', 'Trusted'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                    statusFilter === st
                      ? 'bg-[#252D48] text-white'
                      : 'border border-[#DCE2F1] text-[#69748F]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Monitored Products Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {filteredProducts.map((item) => {
              const s = item.summary;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E1E6F1] bg-white p-5 shadow-sm space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-[#E9ECF8] px-2.5 py-0.5 text-[11px] font-bold text-[#46558B]">
                        {item.marketplace}
                      </span>
                      <h2 className="mt-2 text-base font-bold text-[#252D48]">
                        {item.productName}
                      </h2>
                      <p className="mt-1 text-xs text-[#69748F] flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#202744]">
                          <Star size={13} className="fill-[#E8A33E] text-[#E8A33E]" /> {s.averageRating}/5
                        </span>
                        <span>{s.totalReviews} reviews</span>
                        <span>{s.flaggedCount} flagged</span>
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                        s.overallStatus === 'High Alert'
                          ? 'bg-[#FFE2E4] text-[#DC5264]'
                          : s.overallStatus === 'Needs Review'
                          ? 'bg-[#FFE9D9] text-[#E88B32]'
                          : 'bg-[#DDF5EE] text-[#159B73]'
                      }`}
                    >
                      {s.overallStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-xl bg-[#DDF5EE]/70 p-2">
                      <p className="text-[#159B73] font-bold">{s.riskCounts.low}</p>
                      <p className="text-[11px] text-[#4C5675]">Low Risk</p>
                    </div>
                    <div className="rounded-xl bg-[#FFE9D9]/70 p-2">
                      <p className="text-[#E88B32] font-bold">{s.riskCounts.medium}</p>
                      <p className="text-[11px] text-[#4C5675]">Medium Risk</p>
                    </div>
                    <div className="rounded-xl bg-[#FFE2E4]/70 p-2">
                      <p className="text-[#DC5264] font-bold">{s.riskCounts.high}</p>
                      <p className="text-[11px] text-[#4C5675]">High Risk</p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleInvestigate(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#252D48] px-4 py-2 text-xs font-semibold text-white hover:bg-[#46558B]"
                    >
                      <FileSearch size={14} /> Open Investigation <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Flagged Reviews Feed */}
          <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
            <h2 className="font-bold text-[#252D48] flex items-center gap-2">
              <ShieldAlert size={18} className="text-[#DC5264]" />
              Flagged CSV Reviews ({flaggedReviews.length})
            </h2>

            {flaggedReviews.length === 0 ? (
              <p className="text-sm text-[#78829A]">No flagged reviews in the current filter.</p>
            ) : (
              <div className="space-y-3">
                {flaggedReviews.slice(0, 15).map((rev, idx) => (
                  <div
                    key={`${rev.id}-${idx}`}
                    className="rounded-xl border border-[#EEF1F8] bg-[#FAFBFD] p-4 flex flex-wrap items-start justify-between gap-3"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <p className="text-xs font-bold text-[#202744]">
                        {rev.reviewer} · {rev.rating}/5 ·{' '}
                        <span className="text-[#46558B]">
                          [{rev.searchedMarketplace}] {rev.searchedProduct}
                        </span>
                      </p>
                      <p className="text-xs leading-5 text-[#69748F]">
                        {rev.comment.slice(0, 200)}
                        {rev.comment.length > 200 ? '...' : ''}
                      </p>
                      <p className="text-[11px] text-[#46558B] font-medium">
                        Signals: {rev.reasons.join(' · ')}
                      </p>
                    </div>
                    <RiskBadge score={rev.riskScore} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
