
import { TrendingUp } from "lucide-react";

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  color = "bg-[#DCE2F1]",
  iconColor = "text-[#46558B]",
  trend
}) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E1E6F1] shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          {Icon && <Icon size={23} className={iconColor} />}
        </div>

        {trend && (
          <span className="flex items-center gap-1 text-xs font-semibold text-[#159B73]">
            <TrendingUp size={14} />
            {trend}
          </span>
        )}
      </div>

      <p className="text-sm text-[#69748F] mt-5">{title}</p>

      <h2 className="text-2xl font-bold text-[#202744] mt-1">
        {value}
      </h2>

      <p className="text-xs text-[#78829A] mt-2">{description}</p>
    </div>
  );
};

export default StatCard;
