
import {
  Brain,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  ArrowRight
} from "lucide-react";

const IntelligenceBrief = ({ insights = [] }) => {
  const iconList = {
    warning: AlertTriangle,
    trend: TrendingUp,
    suggestion: Lightbulb
  };

  const colorList = {
    warning: "bg-[#FFE2E4] text-[#DC5264]",
    trend: "bg-[#DFE9FF] text-[#4778D8]",
    suggestion: "bg-[#DCE2F1] text-[#46558B]"
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E1E6F1] shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-[#DCE2F1] flex items-center justify-center">
          <Brain size={21} className="text-[#46558B]" />
        </div>

        <div>
          <h3 className="text-base font-bold text-[#202744]">
            Intelligence Brief
          </h3>
          <p className="text-xs text-[#78829A] mt-1">
            Review monitoring observations
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {insights.length > 0 ? (
          insights.map((insight, index) => {
            const Icon = iconList[insight.type] || Lightbulb;
            const colors = colorList[insight.type] || colorList.suggestion;

            return (
              <div key={insight.id || index} className="flex gap-3">
                <div className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center ${colors}`}>
                  <Icon size={18} />
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#202744]">
                    {insight.title}
                  </h4>

                  <p className="text-xs text-[#69748F] mt-1 leading-5">
                    {insight.description}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-sm text-center text-[#78829A] py-6">
            No intelligence observations available.
          </p>
        )}
      </div>

      <p className="text-[11px] text-[#78829A] mt-5 pt-4 border-t border-[#E1E6F1]">
        Insights are experimental indicators based on the available review data.
        They do not confirm fraudulent activity.
      </p>
    </div>
  );
};

export default IntelligenceBrief;
