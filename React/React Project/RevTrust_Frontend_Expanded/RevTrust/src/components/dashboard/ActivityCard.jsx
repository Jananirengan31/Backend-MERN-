
import { Clock, Upload, Search, ShieldAlert, CheckCircle } from "lucide-react";

const iconList = {
  upload: Upload,
  analysis: Search,
  warning: ShieldAlert,
  success: CheckCircle
};

const ActivityCard = ({ activities = [] }) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#E8E0F5] shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-bold text-[#20133D]">
            Recent Activity
          </h3>
          <p className="text-xs text-[#958BA8] mt-1">
            Your latest platform activities
          </p>
        </div>

        <Clock size={19} className="text-[#958BA8]" />
      </div>

      <div className="space-y-5">
        {activities.length > 0 ? (
          activities.map((activity, index) => {
            const Icon = iconList[activity.type] || Search;

            return (
              <div key={activity.id || index} className="flex gap-3">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F0EAFE] flex items-center justify-center">
                  <Icon size={18} className="text-[#5B2C9F]" />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#20133D]">
                    {activity.title}
                  </p>

                  <p className="text-xs text-[#6F6485] mt-1">
                    {activity.description}
                  </p>

                  <p className="text-[11px] text-[#958BA8] mt-2">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-sm text-center text-[#958BA8] py-8">
            No recent activity available.
          </p>
        )}
      </div>
    </div>
  );
};

export default ActivityCard;
