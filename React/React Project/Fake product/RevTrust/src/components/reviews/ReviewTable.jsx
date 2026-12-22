import { useMemo, useState } from 'react';
import { Eye, CheckCircle2, Search } from 'lucide-react';
import RiskBadge from './RiskBadge';
import ReviewDetails from './ReviewDetails';

const PAGE_SIZE = 20;

const ReviewTable = ({ reviews = [] }) => {
  const [selectedReview, setSelectedReview] = useState(null);
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return reviews;
    return reviews.filter(
      (r) =>
        String(r.reviewer || '').toLowerCase().includes(q) ||
        String(r.comment || '').toLowerCase().includes(q) ||
        String(r.summary || '').toLowerCase().includes(q)
    );
  }, [reviews, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#E1E6F1] overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#E1E6F1] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#202744]">
              Review Records ({filtered.length})
            </h3>
            <p className="text-xs text-[#78829A] mt-1">
              CSV review text, rating, reviewer, date, and calculated risk indicators
            </p>
          </div>

          {reviews.length > 0 && (
            <div className="flex items-center gap-2 rounded-xl border border-[#DCE2F1] px-3 py-2">
              <Search size={15} className="text-[#78829A]" />
              <input
                type="text"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setPage(1);
                }}
                placeholder="Filter reviews..."
                className="text-xs outline-none w-44 text-[#202744]"
              />
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F5F6FA]">
              <tr className="text-xs text-[#69748F]">
                <th className="p-4 font-semibold">Reviewer</th>
                <th className="p-4 font-semibold">Rating</th>
                <th className="p-4 font-semibold">Review Text</th>
                <th className="p-4 font-semibold">Risk Score</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {visibleRows.length > 0 ? (
                visibleRows.map((review) => (
                  <tr
                    key={review.id}
                    className="border-t border-[#E1E6F1] hover:bg-[#FAF9FF] align-top"
                  >
                    <td className="p-4 text-sm font-medium text-[#202744] whitespace-nowrap">
                      <div>{review.reviewer}</div>
                      {review.verifiedPurchase === true && (
                        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#DDF5EE] px-2 py-0.5 text-[10px] font-semibold text-[#159B73]">
                          <CheckCircle2 size={10} /> Verified
                        </span>
                      )}
                    </td>

                    <td className="p-4 text-sm font-semibold text-[#202744] whitespace-nowrap">
                      {review.rating}/5
                    </td>

                    <td className="p-4 text-sm text-[#69748F] min-w-[240px] max-w-md">
                      {review.summary && review.summary !== review.comment && (
                        <p className="font-semibold text-[#252D48] text-xs mb-1">
                          {review.summary}
                        </p>
                      )}
                      <p className="line-clamp-3 leading-5">{review.comment}</p>
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <RiskBadge score={review.riskScore} />
                    </td>

                    <td className="p-4 text-xs text-[#78829A] whitespace-nowrap">
                      {review.date}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedReview(review)}
                        className="flex items-center gap-1 text-xs font-semibold text-[#46558B] hover:underline"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-sm text-[#78829A]">
                    No matching review records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-[#E1E6F1] px-5 py-3 text-xs text-[#69748F]">
            <span>
              Page {safePage} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-[#DCE2F1] px-3 py-1.5 font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-[#DCE2F1] px-3 py-1.5 font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {selectedReview && (
        <ReviewDetails
          review={selectedReview}
          onClose={() => setSelectedReview(null)}
        />
      )}
    </>
  );
};

export default ReviewTable;
