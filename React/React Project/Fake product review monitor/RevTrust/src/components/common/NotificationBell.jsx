
import { Bell } from "lucide-react";

const NotificationBell = ({ count = 0, onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-label="Open notifications"
      className="relative w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-[#E1E6F1] hover:bg-[#E9ECF8] transition"
    >
      <Bell size={21} className="text-[#46558B]" />

      {count > 0 && (
        <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#DC5264] text-white text-[10px] font-bold">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
};

export default NotificationBell;
