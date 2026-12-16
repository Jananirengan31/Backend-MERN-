
import { Bell } from "lucide-react";

const NotificationBell = ({ count = 0, onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-label="Open notifications"
      className="relative w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-[#E8E0F5] hover:bg-[#F0EAFE] transition"
    >
      <Bell size={21} className="text-[#5B2C9F]" />

      {count > 0 && (
        <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#DC5264] text-white text-[10px] font-bold">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
};

export default NotificationBell;
