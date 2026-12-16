
import { NavLink } from "react-router-dom";

const SidebarItem = ({ item, collapsed = false }) => {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      title={collapsed ? item.label : ""}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
          isActive
            ? "bg-[#5B2C9F] text-white shadow-md"
            : "text-purple-200 hover:bg-[#38265B] hover:text-white"
        } ${collapsed ? "justify-center" : ""}`
      }
    >
      <Icon size={20} />

      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  );
};

export default SidebarItem;
