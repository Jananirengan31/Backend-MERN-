import { useMemo, useState } from 'react';
import { Search, ShieldCheck, UserRound } from 'lucide-react';
import { useReview } from '../../context/ReviewContext';

export default function AuditLogs() {
  const { auditLogs = [] } = useReview() || {};
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState('All');

  const modules = useMemo(() => {
    const set = new Set(['All']);
    auditLogs.forEach((l) => {
      if (l.module) set.add(l.module);
    });
    return Array.from(set);
  }, [auditLogs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return auditLogs.filter((l) => {
      const modOk = moduleFilter === 'All' || l.module === moduleFilter;
      const qOk =
        !q ||
        l.action.toLowerCase().includes(q) ||
        (l.actor || '').toLowerCase().includes(q) ||
        (l.details || '').toLowerCase().includes(q);
      return modOk && qOk;
    });
  }, [auditLogs, query, moduleFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#252D48]">Live Audit Logs</h2>
          <p className="text-xs text-[#69748F] mt-1">
            Real-time chronological trail of sign-ins, product searches, investigation decisions, and admin actions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-[#DCE2F1] bg-white px-3 py-2">
            <Search size={15} className="text-[#78829A]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search audit events..."
              className="text-xs outline-none w-44"
            />
          </div>
          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            className="rounded-xl border border-[#DCE2F1] bg-white px-3 py-2 text-xs font-semibold text-[#252D48]"
          >
            {modules.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DCE2F1] bg-white p-10 text-center text-sm text-[#78829A]">
          No audit events recorded yet. Actions you perform in the workspace appear here in real time.
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E1E6F1] bg-white px-5 py-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F6FA] text-[#46558B]">
                  {log.module === 'Security' ? <ShieldCheck size={17} /> : <UserRound size={17} />}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-[#202744]">{log.action}</p>
                    <span className="rounded-full bg-[#E9ECF8] px-2.5 py-0.5 text-[10px] font-semibold text-[#46558B]">
                      {log.module}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#69748F]">
                    Actor: <strong className="text-[#252D48]">{log.actor}</strong>
                    {log.details ? ` — ${log.details}` : ''}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    log.status === 'Blocked'
                      ? 'bg-[#FFE2E4] text-[#DC5264]'
                      : 'bg-[#DDF5EE] text-[#159B73]'
                  }`}
                >
                  {log.status}
                </span>
                <p className="mt-1 text-[11px] text-[#929BB0]">
                  {new Date(log.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
