import { useState } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { Lock, ShieldAlert, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { verifyAndUnlockAdmin } from '../services/authService';

export default function RoleBasedRoute({ role }) {
  const { user, setUser } = useAuth() || {};
  const navigate = useNavigate();
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');

  let activeUser = user;
  if (!activeUser) {
    try {
      activeUser = JSON.parse(localStorage.getItem('revtrust_session'));
    } catch {
      activeUser = null;
    }
  }

  if (!activeUser) {
    return <Navigate to="/login" replace />;
  }

  if (activeUser.role === role) {
    return <Outlet />;
  }

  const handleUnlock = (e) => {
    e.preventDefault();
    setError('');
    try {
      const adminUser = verifyAndUnlockAdmin(adminPassword);
      setUser?.(adminUser);
      setAdminPassword('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-lg py-10">
      <div className="rounded-3xl border border-[#E1E6F1] bg-white p-7 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE2E4] text-[#DC5264]">
            <ShieldAlert size={24} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#DC5264]">
              Restricted Area
            </p>
            <h1 className="text-xl font-bold text-[#252D48]">
              Administration Access Only
            </h1>
          </div>
        </div>

        <p className="text-sm leading-6 text-[#69748F]">
          You are currently signed in as <strong>{activeUser.name}</strong> ({activeUser.role}). Only authorized Administration personnel with the specific Admin password can access this section.
        </p>

        <form onSubmit={handleUnlock} className="space-y-3">
          <label className="block text-sm font-medium text-[#252D48]">
            Enter Specific Admin Password
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#DCE2F1] px-3 focus-within:border-[#46558B]">
              <Lock size={16} className="text-[#78829A]" />
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Administrator password"
                className="w-full py-3 text-sm outline-none"
              />
            </div>
          </label>
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#252D48] py-3 text-sm font-semibold text-white hover:bg-[#46558B] transition"
          >
            Unlock Administration
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate('/customer/product-analyzer')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#46558B] hover:underline"
        >
          <ArrowLeft size={14} /> Return to Customer Workspace
        </button>
      </div>
    </div>
  );
}
