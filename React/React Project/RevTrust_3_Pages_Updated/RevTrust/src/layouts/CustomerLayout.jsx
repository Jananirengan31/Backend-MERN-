import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";
import Header from "../components/common/Header";

export default function CustomerLayout() {
  return (
    <div className="min-h-screen bg-[#F6F4FF]">
      <Sidebar />
      <div className="min-h-screen md:ml-64">
        <Header />
        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
