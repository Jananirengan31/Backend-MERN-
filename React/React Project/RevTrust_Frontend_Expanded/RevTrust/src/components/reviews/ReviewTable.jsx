
import { useState } from "react";
import { Eye } from "lucide-react";
import RiskBadge from "./RiskBadge";
import ReviewDetails from "./ReviewDetails";

const ReviewTable = ({ reviews = [] }) => {
  const [selectedReview, setSelectedReview] = useState(null);

  return (
    <>
      <div className="bg-white rounded-2xl border border-[#E8E0F5] overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#E8E0F5]">
          <h3 className="text-base font-bold text-[#20133D]">
            Review Monitoring
          </h3>
          <p className="text-xs text-[#958BA8] mt-1">
            Review records and risk assessments
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F6F4FF]">
              <tr className="text-xs text-[#6F6485]">
                <th className="p-4 font-semibold">Reviewer</th>
                <th className="p-4 font-semibold">Product</th>
                <th className="p-4 font-semibold">Rating</th>
                <th className="p-4 font-semibold">Risk Score</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <tr
                    key={review.id}
                    className="border-t border-[#E8E0F5] hover:bg-[#FAF9FF]"
                  >
                    <td className="p-4 text-sm font-medium text-[#20133D]">
                      {review.reviewer}
                    </td>

                    <td className="p-4 text-sm text-[#6F6485]">
                      {review.product}
                    </td>

                    <td className="p-4 text-sm text-[#20133D]">
                      {review.rating}/5
                    </td>

                    <td className="p-4">
                      <RiskBadge score={review.riskScore} />
                    </td>

                    <td className="p-4 text-xs text-[#958BA8]">
                      {review.date}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => setSelectedReview(review)}
                        className="flex items-center gap-1 text-xs font-semibold text-[#5B2C9F] hover:underline"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-sm text-[#958BA8]">
                    No review records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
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
