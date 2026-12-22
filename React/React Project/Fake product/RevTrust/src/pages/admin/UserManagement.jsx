import { useState } from 'react';
import { ShieldCheck, UserRound, Lock, CheckCircle2 } from 'lucide-react';
import {
  getRegisteredUsers,
  getUserEffectiveStatus,
  updateUserAccountStatus,
} from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import AuditLogs from './AuditLogs';

export default function UserManagement() {
  const { user: currentUser } = useAuth() || {};
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState(() => getRegisteredUsers());
  const [notice, setNotice] = useState('');

  const refreshUsers = () => setUsers(getRegisteredUsers());

  const handleToggleStatus = (account) => {
    const currentStatus = getUserEffectiveStatus(account);
    const nextStatus = currentStatus === 'Active' ? 'Disabled' : 'Active';
    try {
      updateUserAccountStatus(account.email, nextStatus, currentUser?.name);
      refreshUsers();
      setNotice(`${account.email} marked as ${nextStatus}.`);
    } catch (err) {
      setNotice(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            ACCESS CONTROL &amp; ACTIVITY
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            User Management &amp; Audit Logs
          </h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Manage real registered accounts and inspect live system audit events.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E1E6F1] bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setTab('users')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === 'users'
                ? 'bg-[#46558B] text-white'
                : 'text-[#69748F] hover:text-[#252D48]'
            }`}
          >
            User Accounts ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('audit')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === 'audit'
                ? 'bg-[#46558B] text-white'
                : 'text-[#69748F] hover:text-[#252D48]'
            }`}
          >
            Audit Logs
          </button>
        </div>
      </div>

      {tab === 'users' ? (
        <div className="space-y-4">
          {notice && (
            <div className="flex items-center gap-2 rounded-xl bg-[#E9ECF8] px-4 py-3 text-xs font-semibold text-[#252D48]">
              <CheckCircle2 size={15} className="text-[#46558B]" /> {notice}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {users.map((acc) => {
              const status = getUserEffectiveStatus(acc);
              const isAdminAcc = acc.role === 'admin';
              const isCurrent = currentUser?.email?.toLowerCase() === acc.email.toLowerCase();

              return (
                <div
                  key={acc.email}
                  className="rounded-2xl border border-[#E1E6F1] bg-white p-5 shadow-sm flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isAdminAcc ? 'bg-[#252D48] text-white' : 'bg-[#E9ECF8] text-[#46558B]'
                      }`}
                    >
                      {isAdminAcc ? <ShieldCheck size={20} /> : <UserRound size={20} />}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#202744]">{acc.name}</h3>
                        {isCurrent && (
                          <span className="rounded-full bg-[#DDF5EE] px-2 py-0.5 text-[10px] font-bold text-[#159B73]">
                            Active Session
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#69748F] mt-0.5">{acc.email}</p>
                      <div className="mt-2 flex items-center gap-2 text-[11px]">
                        <span className="rounded-full bg-[#F5F6FA] px-2.5 py-0.5 font-semibold capitalize text-[#252D48]">
                          {acc.role}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-semibold ${
                            status === 'Active'
                              ? 'bg-[#DDF5EE] text-[#159B73]'
                              : 'bg-[#FFE2E4] text-[#DC5264]'
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {isAdminAcc ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#69748F]">
                      <Lock size={13} /> Protected
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(acc)}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                        status === 'Active'
                          ? 'border border-rose-200 text-rose-600 hover:bg-rose-50'
                          : 'border border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                      }`}
                    >
                      {status === 'Active' ? 'Disable' : 'Enable'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <AuditLogs />
      )}
    </div>
  );
}
