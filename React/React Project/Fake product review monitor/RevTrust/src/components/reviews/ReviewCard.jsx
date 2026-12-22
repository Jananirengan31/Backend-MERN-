
import { Star, UserRound, CalendarDays } from "lucide-react";
import RiskBadge from "./RiskBadge";

const ReviewCard = ({ review, onViewDetails }) => {
  return (
    <div className="bg-white border border-[#E1E6F1] rounded-2xl p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#DCE2F1] flex items-center justify-center">
            <UserRound size={20} className="text-[#46558B]" />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#202744]">
              {review.reviewer}
            </h4>
            <p className="text-xs text-[#78829A]">
              {review.product}
            </p>
          </div>
        </div>

        <RiskBadge score={review.riskScore} />
      </div>

      <div className="flex items-center gap-1 mt-4">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={15}
            className={
              index < review.rating
                ? "fill-[#E8A33E] text-[#E8A33E]"
                : "text-[#D8D1E3]"
            }
          />
        ))}

        <span className="text-xs text-[#69748F] ml-2">
          {review.rating}/5
        </span>
      </div>

      <p className="text-sm text-[#69748F] leading-6 mt-3">
        {review.comment}
      </p>

      <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#E1E6F1]">
        <span className="flex items-center gap-1 text-xs text-[#78829A]">
          <CalendarDays size={14} />
          {review.date}
        </span>

        <button
          onClick={() => onViewDetails?.(review)}
          className="text-xs font-semibold text-[#46558B] hover:text-[#252D48]"
        >
          View Details →
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
