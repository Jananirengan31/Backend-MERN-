import { X, UserRound, Package, CalendarDays, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import RiskBadge from './RiskBadge';

const ReviewDetails = ({ review, onClose }) => {
  if (!review) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#202744]/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-[#202744]">Review Details</h2>
            <p className="text-xs text-[#78829A] mt-1">
              CSV review record and calculated risk indicators
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#E9ECF8]"
            aria-label="Close review details"
          >
            <X size={20} className="text-[#69748F]" />
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs text-[#78829A] mb-1">Reviewer (CSV)</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#202744]">
              <UserRound size={18} />
              {review.reviewer}
              {review.verifiedPurchase === true && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF5EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#159B73]">
                  <CheckCircle2 size={12} /> Verified Purchase
                </span>
              )}
              {review.verifiedPurchase === false && (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  <AlertCircle size={12} /> Unverified
                </span>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs text-[#78829A] mb-1">Product (CSV)</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#202744]">
              <Package size={18} />
              <span>{review.product}</span>
              {review.productId && (
                <span className="text-xs font-mono text-[#69748F]">
                  ({review.productId})
                </span>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs text-[#78829A] mb-1">Review Date (CSV)</p>
            <div className="flex items-center gap-2 text-sm text-[#202744]">
              <CalendarDays size={18} />
              {review.date}
            </div>
          </div>

          {review.summary && review.summary !== review.comment && (
            <div>
              <p className="text-xs text-[#78829A] mb-1">Summary (CSV)</p>
              <p className="text-sm font-semibold text-[#252D48]">{review.summary}</p>
            </div>
          )}

          <div>
            <p className="text-xs text-[#78829A] mb-2">Review Text (CSV)</p>
            <div className="flex gap-2 bg-[#F5F6FA] p-4 rounded-xl">
              <MessageSquare size={18} className="text-[#46558B] shrink-0 mt-0.5" />
              <p className="text-sm text-[#69748F] leading-6">{review.comment}</p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-[#202744]">Rating (CSV)</span>
            <span className="text-sm font-bold text-[#46558B]">{review.rating}/5</span>
          </div>

          {review.sentiment && (
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-[#202744]">
                Sentiment ({review.sentimentSource === 'csv' ? 'CSV Field' : 'Calculated'})
              </span>
              <span className="text-sm font-semibold text-[#252D48]">
                {review.sentiment}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-[#202744]">
              Calculated Risk Indicator
            </span>
            <RiskBadge score={review.riskScore} />
          </div>

          {review.reasons?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-[#202744] mb-2">
                Observed Indicators (Calculated)
              </h3>

              <ul className="space-y-1.5">
                {review.reasons.map((reason, index) => (
                  <li key={index} className="text-sm text-[#69748F]">
                    • {reason}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-[#78829A] border-t border-[#E1E6F1] pt-4">
            Risk scores are rule-based indicators calculated from CSV patterns and do not confirm that a review is fake.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewDetails;
