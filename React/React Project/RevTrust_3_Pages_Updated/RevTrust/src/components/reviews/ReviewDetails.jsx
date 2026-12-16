
import { X, UserRound, Package, CalendarDays, MessageSquare } from "lucide-react";
import RiskBadge from "./RiskBadge";

const ReviewDetails = ({ review, onClose }) => {
  if (!review) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#20133D]/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-[#20133D]">
              Review Details
            </h2>
            <p className="text-xs text-[#958BA8] mt-1">
              Review information and risk assessment
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#F0EAFE]"
            aria-label="Close review details"
          >
            <X size={20} className="text-[#6F6485]" />
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs text-[#958BA8] mb-2">Reviewer</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#20133D]">
              <UserRound size={18} />
              {review.reviewer}
            </div>
          </div>

          <div>
            <p className="text-xs text-[#958BA8] mb-2">Product</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#20133D]">
              <Package size={18} />
              {review.product}
            </div>
          </div>

          <div>
            <p className="text-xs text-[#958BA8] mb-2">Review Date</p>
            <div className="flex items-center gap-2 text-sm text-[#20133D]">
              <CalendarDays size={18} />
              {review.date}
            </div>
          </div>

          <div>
            <p className="text-xs text-[#958BA8] mb-2">Review Comment</p>
            <div className="flex gap-2 bg-[#F6F4FF] p-4 rounded-xl">
              <MessageSquare size={18} className="text-[#5B2C9F] shrink-0" />
              <p className="text-sm text-[#6F6485] leading-6">
                {review.comment}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-[#20133D]">
              Rating
            </span>
            <span className="text-sm font-bold text-[#5B2C9F]">
              {review.rating}/5
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-[#20133D]">
              Risk Assessment
            </span>
            <RiskBadge score={review.riskScore} />
          </div>

          {review.reasons?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-[#20133D] mb-3">
                Observed Indicators
              </h3>

              <ul className="space-y-2">
                {review.reasons.map((reason, index) => (
                  <li key={index} className="text-sm text-[#6F6485]">
                    • {reason}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-[#958BA8] border-t border-[#E8E0F5] pt-4">
            Risk scores are experimental indicators and do not confirm that a review is fake.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewDetails;
