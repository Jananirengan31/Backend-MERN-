import { NavLink } from "react-router-dom";
import { LayoutDashboard, Search, Upload, ShieldCheck } from "lucide-react";

const links = [
  { label: "Overview", path: "/customer/overview", icon: LayoutDashboard },
  { label: "Product Analyzer", path: "/customer/product-analyzer", icon: Search },
  { label: "CSV Upload", path: "/customer/csv-upload", icon: Upload },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-[#241746] text-white md:flex">
      <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#9B72E8] to-[#5B2C9F]">
          <ShieldCheck size={25} />
        </div>
        <div>
          <p className="text-xl font-bold">Rev<span className="text-[#BFA5FF]">Trust</span></p>
          <p className="text-[10px] tracking-wide text-purple-200">Real Reviews. Real Insights.</p>
        </div>
      </div>
      <div className="px-5 pb-2 pt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-300">Workspace</div>
      <nav className="flex-1 space-y-2 px-3 py-3">
        {links.map(({ label, path, icon: Icon }) => (
          <NavLink key={path} to={path} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-[#6D43B3] text-white shadow-lg" : "text-purple-100 hover:bg-white/10"}`}>
            <Icon size={19} />{label}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-white/10 px-6 py-5 text-xs text-purple-300">Review intelligence workspace</div>
    </aside>
  );
}
