
import { ShieldCheck } from "lucide-react";

const Logo = ({ collapsed = false }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7900FF] to-[#5B2C9F] flex items-center justify-center shadow-lg">
        <ShieldCheck size={26} className="text-white" />
      </div>

      {!collapsed && (
        <div>
          <h1 className="text-xl font-bold text-white">
            Rev<span className="text-[#A78BFA]">Trust</span>
          </h1>
          <p className="text-[10px] text-purple-200 tracking-wide">
            Real Reviews. Real Insights.
          </p>
        </div>
      )}
    </div>
  );
};

export default Logo;
