import { Link } from 'react-router-dom';
import {
  Search,
  MessageSquareText,
  ShieldAlert,
  ClipboardList,
  ArrowRight,
  Activity,
  Users,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import { getRegisteredUsers } from '../../services/authService';
import StatCard from '../../components/dashboard/StatCard';

export default function AdminOverview() {
  const {
    analysisHistory = [],
    investigations = [],
    auditLogs = [],
  } = useReview() || {};

  const totalReviewsScanned = analysisHistory.reduce(
    (sum, item) => sum + (item.summary?.totalReviews || 0),
    0
  );
  const totalFlagged = analysisHistory.reduce(
    (sum, item) => sum + (item.summary?.flaggedCount || 0),
    0
  );
  const openCases = investigations.filter(
    (inv) => inv.status === 'Open' || inv.status === 'Investigating'
  ).length;
  const usersCount = getRegisteredUsers().length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            ADMINISTRATION COMMAND CENTER
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">Admin Home</h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Live operational overview based strictly on searched products, investigations, and user activity.
          </p>
        </div>

        <Link
          to="/admin/monitoring"
          className="inline-flex items-center gap-2 rounded-xl bg-[#252D48] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#46558B]"
        >
          Open Detection Monitor <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Products Searched"
          value={analysisHistory.length}
          description="Real searches executed in Product Analyzer"
          icon={Search}
        />
        <StatCard
          title="CSV Reviews Scanned"
          value={totalReviewsScanned}
          description="Total matching records evaluated"
          icon={MessageSquareText}
        />
        <StatCard
          title="Flagged Indicators"
          value={totalFlagged}
          description="Reviews triggering rule-based signals"
          icon={ShieldAlert}
        />
        <StatCard
          title="Open Investigations"
          value={openCases}
          description={`${usersCount} registered accounts on system`}
          icon={ClipboardList}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Live Searched Products */}
        <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#252D48]">Live Searched Products</h2>
            <Link to="/admin/monitoring" className="text-xs font-semibold text-[#46558B] hover:underline">
              View all
            </Link>
          </div>

          {analysisHistory.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#78829A]">
              No products searched yet. Products searched in Product Analyzer appear here in real time.
            </p>
          ) : (
            <div className="space-y-3">
              {analysisHistory.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#F5F6FA] p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#202744]">
                      {item.productName}
                    </p>
                    <p className="text-xs text-[#69748F]">
                      {item.marketplace} · {item.summary.totalReviews} reviews · Avg {item.summary.averageRating}/5
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      item.summary.overallStatus === 'High Alert'
                        ? 'bg-[#FFE2E4] text-[#DC5264]'
                        : item.summary.overallStatus === 'Needs Review'
                        ? 'bg-[#FFE9D9] text-[#E88B32]'
                        : 'bg-[#DDF5EE] text-[#159B73]'
                    }`}
                  >
                    {item.summary.overallStatus}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Audit Activity & Investigations */}
        <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#252D48] flex items-center gap-2">
              <Activity size={18} className="text-[#46558B]" /> Recent Activity Feed
            </h2>
            <Link to="/admin/users" className="text-xs font-semibold text-[#46558B] hover:underline">
              Audit Logs
            </Link>
          </div>

          {auditLogs.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#78829A]">
              No activity logged yet. Sign-ins, searches, and case updates appear here live.
            </p>
          ) : (
            <div className="space-y-2.5">
              {auditLogs.slice(0, 6).map((log) => (
                <div
                  key={log.id}
                  className="flex items-start justify-between gap-3 border-b border-[#EEF1F8] pb-2.5 last:border-0"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#202744]">
                      {log.action} <span className="font-normal text-[#69748F]">· {log.actor}</span>
                    </p>
                    <p className="truncate text-[11px] text-[#78829A]">{log.details}</p>
                  </div>
                  <span className="shrink-0 text-[10px] text-[#929BB0]">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-2 border-t border-[#EEF1F8] flex flex-wrap gap-2">
            <Link
              to="/moderator/details"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2F1] px-3 py-2 text-xs font-semibold text-[#46558B] hover:bg-[#F5F6FA]"
            >
              <ClipboardList size={14} /> Investigations ({investigations.length})
            </Link>
            <Link
              to="/admin/users"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2F1] px-3 py-2 text-xs font-semibold text-[#46558B] hover:bg-[#F5F6FA]"
            >
              <Users size={14} /> Users ({usersCount})
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
