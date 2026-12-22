import { Outlet } from 'react-router-dom';
import Sidebar from '../components/sidebar/Sidebar';

export default function RoleLayout() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Sidebar />
      <main className="min-h-screen min-w-0 pl-[76px] md:pl-[272px]">
        <div className="mx-auto w-full max-w-[1700px] p-4 sm:p-6 lg:p-8"><Outlet /></div>
      </main>
    </div>
  );
}
