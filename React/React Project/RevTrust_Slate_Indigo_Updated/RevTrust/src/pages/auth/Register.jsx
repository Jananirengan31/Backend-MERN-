import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/authService';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const nav = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setError('');
    try {
      registerUser({ ...form, role: 'customer' });
      nav('/login', { state: { registered: true, email: form.email } });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold text-[#252D48]">Create your account</h1>
      <p className="mt-2 text-sm text-[#69748F]">
        Start monitoring product review quality.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {[
          ['name', 'Full name', 'text'],
          ['email', 'Email address', 'email'],
          ['password', 'Password', 'password'],
        ].map(([name, label, type]) => (
          <label key={name} className="block text-sm font-medium">
            {label}
            <input
              required
              name={name}
              type={type}
              minLength={name === 'password' ? 6 : undefined}
              value={form[name]}
              onChange={change}
              className="mt-2 w-full rounded-xl border p-3"
            />
          </label>
        ))}
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button className="w-full rounded-xl bg-[#46558B] p-3 font-semibold text-white hover:bg-[#252D48] transition">
          Create account
        </button>
      </form>
      <p className="mt-5 text-sm text-[#69748F]">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-[#46558B]">
          Sign in
        </Link>
      </p>
    </>
  );
}
