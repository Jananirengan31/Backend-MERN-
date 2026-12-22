
import { useNavigate } from "react-router-dom";
import {
  Search,
  Upload,
  Brain,
  ChartNoAxesCombined,
  ArrowUpRight
} from "lucide-react";

const actions = [
  {
    title: "Analyze Product",
    description: "Start a product review analysis",
    icon: Search,
    path: "/customer/product-analyzer",
    color: "bg-[#DCE2F1]",
    iconColor: "text-[#46558B]"
  },
  {
    title: "Upload CSV",
    description: "Import your review dataset",
    icon: Upload,
    path: "/customer/csv-upload",
    color: "bg-[#DFE9FF]",
    iconColor: "text-[#4778D8]"
  },
  {
    title: "AI Intelligence",
    description: "Explore suspicious review patterns",
    icon: Brain,
    path: "/customer/ai-intelligence",
    color: "bg-[#FFE9D9]",
    iconColor: "text-[#E88B32]"
  },
  {
    title: "Review Insights",
    description: "Explore review analysis results",
    icon: ChartNoAxesCombined,
    path: "/customer/review-insights",
    color: "bg-[#DDF5EE]",
    iconColor: "text-[#159B73]"
  }
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E1E6F1] shadow-sm">
      <div className="mb-5">
        <h3 className="text-base font-bold text-[#202744]">
          Quick Actions
        </h3>
        <p className="text-xs text-[#78829A] mt-1">
          Access your frequently used tools
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className="flex items-center gap-3 p-4 rounded-xl border border-[#E1E6F1] text-left hover:border-[#A78BFA] hover:bg-[#F5F6FA] transition"
            >
              <div className={`w-11 h-11 shrink-0 rounded-xl ${action.color} flex items-center justify-center`}>
                <Icon size={21} className={action.iconColor} />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-[#202744]">
                  {action.title}
                </h4>

                <p className="text-xs text-[#78829A] mt-1">
                  {action.description}
                </p>
              </div>

              <ArrowUpRight size={17} className="text-[#78829A]" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;
