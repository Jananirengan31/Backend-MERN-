import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, UserRound, Lock } from 'lucide-react';
import { loginUser } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const location = useLocation();
  const [mode, setMode] = useState(location.state?.adminRequired ? 'admin' : 'customer');
  const [email, setEmail] = useState(
    location.state?.adminRequired ? 'admin@revtrust.demo' : location.state?.email || 'customer@revtrust.demo'
  );
  const [password, setPassword] = useState(
    location.state?.adminRequired ? '' : 'demo123'
  );
  const [error, setError] = useState('');
  const nav = useNavigate();
  const { setUser } = useAuth() || {};

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    if (nextMode === 'admin') {
      setEmail('admin@revtrust.demo');
      setPassword('');
    } else {
      setEmail('customer@revtrust.demo');
      setPassword('demo123');
    }
  };

  const submit = (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = loginUser(email, password, { expectedRole: mode });
      setUser?.(user);
      nav(user.role === 'admin' ? '/admin' : '/customer/monitoring');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold text-[#252D48]">Welcome to RevTrust</h1>
      <p className="mt-1.5 text-sm text-[#69748F]">
        Choose Customer or restricted Administrator sign-in.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F5F6FA] p-1">
        <button
          type="button"
          onClick={() => switchMode('customer')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
            mode === 'customer'
              ? 'bg-white text-[#252D48] shadow-sm'
              : 'text-[#69748F] hover:text-[#252D48]'
          }`}
        >
          <UserRound size={15} /> Customer
        </button>
        <button
          type="button"
          onClick={() => switchMode('admin')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
            mode === 'admin'
              ? 'bg-[#252D48] text-white shadow-sm'
              : 'text-[#69748F] hover:text-[#252D48]'
          }`}
        >
          <ShieldCheck size={15} /> Administrator
        </button>
      </div>

      {location.state?.registered && mode === 'customer' && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          Account created successfully. Please sign in to continue.
        </div>
      )}

      {mode === 'admin' && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#DCE2F1] bg-[#F5F6FA] p-3 text-xs text-[#344263]">
          <Lock size={15} className="mt-0.5 shrink-0 text-[#46558B]" />
          <span>
            Administration workspace is restricted to authorized personnel with the specific Admin password.
          </span>
        </div>
      )}

      <form onSubmit={submit} className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-[#252D48]">
          {mode === 'admin' ? 'Administrator Email' : 'Email'}
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={mode === 'admin' ? 'admin@revtrust.demo' : 'you@example.com'}
            className="mt-2 w-full rounded-xl border border-[#DCE2F1] p-3 text-sm outline-none focus:border-[#46558B]"
          />
        </label>
        <label className="block text-sm font-medium text-[#252D48]">
          {mode === 'admin' ? 'Specific Admin Password' : 'Password'}
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === 'admin' ? 'Enter administrator password' : 'Enter password'}
            className="mt-2 w-full rounded-xl border border-[#DCE2F1] p-3 text-sm outline-none focus:border-[#46558B]"
          />
        </label>
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button className="w-full rounded-xl bg-[#46558B] p-3 font-semibold text-white hover:bg-[#252D48] transition">
          {mode === 'admin' ? 'Sign in to Administration' : 'Sign in'}
        </button>
      </form>

      {mode === 'customer' && (
        <>
          <p className="mt-5 text-sm text-[#69748F]">
            New to RevTrust?{' '}
            <Link className="font-semibold text-[#46558B]" to="/register">
              Create customer account
            </Link>
          </p>
          <p className="mt-3 text-xs text-[#78829A]">
            Demo customer: customer@revtrust.demo · Password: demo123
          </p>
          <Link className="mt-3 block text-xs text-[#46558B]" to="/forgot-password">
            Forgot password?
          </Link>
        </>
      )}
    </>
  );
}
