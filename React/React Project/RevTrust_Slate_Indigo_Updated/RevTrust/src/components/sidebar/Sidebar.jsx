import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Search,
  GitCompareArrows,
  Workflow,
  Bell,
  History,
  LayoutGrid,
  ShieldAlert,
  FileText,
  Users,
  BarChart3,
  LogOut,
  Lock,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useReview } from '../../context/ReviewContext';
import { logoutUser, verifyAndUnlockAdmin } from '../../services/authService';

const customerLinks = [
  { label: 'Product Analyzer', hint: 'Search CSV reviews', path: '/customer/product-analyzer', Icon: Search },
  { label: 'Marketplace Comparison', hint: 'Compare searched items', path: '/customer/marketplace-comparison', Icon: GitCompareArrows },
  { label: 'Pattern Explorer', hint: 'View detected signals', path: '/customer/pattern-explorer', Icon: Workflow },
  { label: 'Notifications', hint: 'Live search alerts', path: '/customer/notifications', Icon: Bell, badgeKey: 'unreadNotifications' },
  { label: 'Analysis History', hint: 'Your past searches', path: '/customer/analysis-history', Icon: History, badgeKey: 'historyCount' },
];

const adminLinks = [
  { label: 'Admin Home', hint: 'Live command center', path: '/admin', Icon: LayoutGrid },
  { label: 'Review Detection & Monitoring', hint: 'Flagged search feed', path: '/admin/monitoring', Icon: ShieldAlert },
  { label: 'Investigation Details', hint: 'Case evidence & status', path: '/moderator/details', Icon: FileText },
  { label: 'User Management & Audit Logs', hint: 'Accounts & activity', path: '/admin/users', Icon: Users },
  { label: 'System Analytics', hint: 'Real-time metrics', path: '/admin/analytics', Icon: BarChart3 },
];

export default function Sidebar() {
  const { user, setUser } = useAuth() || {};
  const { notifications = [], analysisHistory = [] } = useReview() || {};
  const navigate = useNavigate();

  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [targetAdminPath, setTargetAdminPath] = useState('/admin');
  const [adminPassword, setAdminPassword] = useState('');
  const [unlockError, setUnlockError] = useState('');

  const isAdmin = user?.role === 'admin';
  const badges = {
    unreadNotifications: notifications.filter((n) => !n.read).length,
    historyCount: analysisHistory.length,
  };

  const handleLogout = () => {
    logoutUser(user?.name);
    setUser?.(null);
    navigate('/login');
  };

  const handleAdminClick = (e, path) => {
    if (isAdmin) return;
    e.preventDefault();
    setTargetAdminPath(path);
    setAdminPassword('');
    setUnlockError('');
    setUnlockModalOpen(true);
  };

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    setUnlockError('');
    try {
      const adminUser = verifyAndUnlockAdmin(adminPassword);
      setUser?.(adminUser);
      setUnlockModalOpen(false);
      setAdminPassword('');
      navigate(targetAdminPath);
    } catch (err) {
      setUnlockError(err.message);
    }
  };

  return (
    <>
      <aside className="revtrust-sidebar fixed inset-y-0 left-0 z-40 flex w-[76px] flex-col text-white md:w-[272px]">
        <Link
          to="/customer/monitoring"
          className="flex items-center justify-center gap-3 border-b border-white/10 px-3 py-5 md:justify-start md:px-6"
          title="RevTrust Home"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7185C1] to-[#46558B] shadow-lg">
            <ShieldCheck size={24} />
          </div>
          <div className="hidden md:block">
            <p className="text-xl font-bold tracking-tight">
              Rev<span className="text-[#AAB7E1]">Trust</span>
            </p>
            <p className="text-[10px] tracking-wide text-[#C0C8DF]">
              Real Reviews. Real Insights.
            </p>
          </div>
        </Link>

        <nav className="flex-1 overflow-y-auto px-2 py-2 md:px-3">
          {/* Group 1: Customer Workspace (5 clear links) */}
          <div>
            <div className="hidden px-4 pb-2 pt-4 text-[10px] font-semibold uppercase tracking-[.18em] text-[#AAB7D2] md:block">
              Customer Workspace
            </div>
            <div className="space-y-1">
              {customerLinks.map(({ label, hint, path, Icon, badgeKey }) => {
                const count = badgeKey ? badges[badgeKey] : 0;
                return (
                  <NavLink
                    key={path}
                    to={path}
                    title={`${label} — ${hint}`}
                    className={({ isActive }) =>
                      `group flex items-center justify-center gap-3 rounded-xl px-2 py-2.5 text-[13px] font-medium transition md:justify-between md:px-3.5 ${
                        isActive
                          ? 'bg-gradient-to-r from-[#46558B] to-[#7185C1] text-white shadow-[0_7px_18px_rgba(10,15,35,.22)]'
                          : 'text-[#D7DDED] hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon size={18} className="shrink-0" />
                      <div className="hidden md:block min-w-0">
                        <p className="truncate leading-tight">{label}</p>
                        <p className="truncate text-[10px] text-white/60 leading-tight mt-0.5">{hint}</p>
                      </div>
                    </div>
                    {count > 0 && (
                      <span className="hidden md:inline-flex min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {count}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>

          {/* Group 2: Administration (5 admin-protected links) */}
          <div className="mt-2">
            <div className="hidden items-center justify-between px-4 pb-2 pt-4 md:flex">
              <span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#AAB7D2]">
                Administration
              </span>
              {!isAdmin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-[#C0C8DF]">
                  <Lock size={9} /> Admin Only
                </span>
              )}
            </div>
            <div className="space-y-1">
              {adminLinks.map(({ label, hint, path, Icon }) => (
                <NavLink
                  key={path}
                  end={path === '/admin'}
                  to={path}
                  onClick={(e) => handleAdminClick(e, path)}
                  title={isAdmin ? `${label} — ${hint}` : `${label} (Admin password required)`}
                  className={({ isActive }) =>
                    `group flex items-center justify-center gap-3 rounded-xl px-2 py-2.5 text-[13px] font-medium transition md:justify-between md:px-3.5 ${
                      isActive && isAdmin
                        ? 'bg-gradient-to-r from-[#46558B] to-[#7185C1] text-white shadow-[0_7px_18px_rgba(10,15,35,.22)]'
                        : !isAdmin
                        ? 'text-[#A9B3CE] hover:bg-white/5 hover:text-white'
                        : 'text-[#D7DDED] hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon size={18} className="shrink-0" />
                    <div className="hidden md:block min-w-0">
                      <p className="truncate leading-tight">{label}</p>
                      <p className="truncate text-[10px] text-white/60 leading-tight mt-0.5">{hint}</p>
                    </div>
                  </div>
                  {!isAdmin && <Lock size={13} className="hidden shrink-0 text-white/45 md:block" />}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>

        <div className="border-t border-white/10 px-2 py-3.5 md:px-4">
          {user && (
            <div className="mb-2.5 hidden rounded-xl bg-white/5 px-3 py-2 md:block">
              <p className="truncate text-xs font-semibold text-white">{user.name}</p>
              <p className="truncate text-[11px] capitalize text-[#C0C8DF]">
                {user.role === 'admin' ? 'Administrator' : 'Customer'}
              </p>
            </div>
          )}
          <button
            onClick={handleLogout}
            title="Sign out"
            className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#D7DDED] transition hover:bg-white/10 hover:text-white md:justify-start"
          >
            <LogOut size={16} className="shrink-0" />
            <span className="hidden md:inline">Sign out</span>
          </button>
        </div>
      </aside>

      {unlockModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#202744]/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9ECF8] text-[#46558B]">
                  <Lock size={18} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#252D48]">
                    Administrator Password Required
                  </h2>
                  <p className="text-xs text-[#69748F]">
                    Only specific Administration personnel can open this workspace.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setUnlockModalOpen(false)}
                className="rounded-lg p-1.5 text-[#69748F] hover:bg-[#F5F6FA]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleUnlockSubmit} className="mt-5 space-y-4">
              <label className="block text-xs font-semibold text-[#252D48]">
                Specific Admin Password
                <input
                  type="password"
                  autoFocus
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter administrator password"
                  className="mt-2 w-full rounded-xl border border-[#DCE2F1] p-3 text-sm outline-none focus:border-[#46558B]"
                />
              </label>
              {unlockError && <p className="text-xs text-rose-600">{unlockError}</p>}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUnlockModalOpen(false)}
                  className="rounded-xl border border-[#DCE2F1] px-4 py-2.5 text-xs font-semibold text-[#46558B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#252D48] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#46558B]"
                >
                  Verify & Open
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
