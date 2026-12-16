import { NavLink } from "react-router-dom";
import { Bell, Search, ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E9E2F3] bg-white/95 backdrop-blur">
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 py-3 sm:px-7">
        <div className="flex items-center gap-3 md:hidden">
          <ShieldCheck className="text-[#5B2C9F]" size={25} />
          <span className="font-bold text-[#32145F]">RevTrust</span>
        </div>
        <div className="hidden items-center gap-2 rounded-xl bg-[#F7F4FC] px-4 py-2.5 md:flex md:w-80">
          <Search size={17} className="text-[#958BA8]" />
          <input className="w-full bg-transparent text-sm outline-none placeholder:text-[#A49AB5]" placeholder="Search your workspace" />
        </div>
        <nav className="flex items-center gap-1 md:hidden">
          <NavLink to="/customer/overview" className={({isActive}) => `rounded-lg px-2 py-2 text-xs ${isActive ? "bg-[#EDE5FF] text-[#5B2C9F]" : "text-[#6F6485]"}`}>Home</NavLink>
          <NavLink to="/customer/product-analyzer" className={({isActive}) => `rounded-lg px-2 py-2 text-xs ${isActive ? "bg-[#EDE5FF] text-[#5B2C9F]" : "text-[#6F6485]"}`}>Products</NavLink>
          <NavLink to="/customer/csv-upload" className={({isActive}) => `rounded-lg px-2 py-2 text-xs ${isActive ? "bg-[#EDE5FF] text-[#5B2C9F]" : "text-[#6F6485]"}`}>CSV</NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Notifications" className="relative rounded-xl p-2.5 text-[#6F6485] hover:bg-[#F6F4FF]"><Bell size={19}/><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#DC5264]"/></button>
          <div className="flex items-center gap-2 rounded-xl bg-[#F6F4FF] p-2 pr-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EADCFB] text-sm font-bold text-[#5B2C9F]">R</div>
            <div className="hidden sm:block"><p className="text-xs font-semibold text-[#20133D]">Workspace</p><p className="text-[10px] text-[#958BA8]">Customer</p></div>
          </div>
        </div>
      </div>
    </header>
  );
}
