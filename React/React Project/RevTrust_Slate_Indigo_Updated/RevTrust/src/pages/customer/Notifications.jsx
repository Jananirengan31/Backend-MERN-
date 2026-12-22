import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Search,
  ArrowRight,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import { analyzeProductFromDataset } from '../../services/reviewService';
import EmptyState from '../../components/ui/EmptyState';

export default function Notifications() {
  const {
    notifications = [],
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    setCurrentAnalysis,
    setItems,
  } = useReview() || {};
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const filtered = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'alerts') return n.priority === 'High' || n.priority === 'Medium';
    return true;
  });

  const handleOpenProduct = async (note) => {
    markNotificationRead?.(note.id);
    if (!note.marketplace || !note.query) return;
    const res = await analyzeProductFromDataset({
      marketplace: note.marketplace,
      query: note.query,
    });
    if (res.status === 'success') {
      setCurrentAnalysis?.(res);
      setItems?.(res.reviews);
      navigate('/customer/review-intelligence');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            LIVE SEARCH ALERTS
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">Notifications</h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Real-time alerts generated only from products you analyze.
          </p>
        </div>

        {notifications.length > 0 && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2F1] bg-white px-3.5 py-2 text-xs font-semibold text-[#46558B] hover:bg-[#F5F6FA]"
            >
              <CheckCheck size={15} /> Mark all read
            </button>
            <button
              type="button"
              onClick={clearNotifications}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              <Trash2 size={15} /> Clear
            </button>
          </div>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="space-y-5">
          <EmptyState
            title="No notifications yet"
            description="Alerts will appear here automatically whenever you analyze a product in Product Analyzer."
          />
          <Link
            to="/customer/product-analyzer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#252D48]"
          >
            <Search size={17} /> Analyze a Product
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {[
              ['all', `All (${notifications.length})`],
              ['unread', `Unread (${notifications.filter((n) => !n.read).length})`],
              ['alerts', 'Risk Alerts Only'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  filter === key
                    ? 'bg-[#46558B] text-white'
                    : 'border border-[#DCE2F1] bg-white text-[#69748F] hover:text-[#252D48]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((note) => {
              const isHigh = note.priority === 'High';
              const isMedium = note.priority === 'Medium';
              return (
                <div
                  key={note.id}
                  className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 transition ${
                    note.read
                      ? 'border-[#E1E6F1] bg-white'
                      : 'border-[#7185C1] bg-[#FAFBFD] shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isHigh
                          ? 'bg-[#FFE2E4] text-[#DC5264]'
                          : isMedium
                          ? 'bg-[#FFE9D9] text-[#E88B32]'
                          : 'bg-[#DDF5EE] text-[#159B73]'
                      }`}
                    >
                      {isHigh || isMedium ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#252D48]">{note.title}</h3>
                        {!note.read && (
                          <span className="rounded-full bg-[#46558B] px-2 py-0.5 text-[10px] font-bold text-white">
                            New
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-5 text-[#69748F]">{note.message}</p>
                      <p className="mt-1 text-[11px] text-[#929BB0]">
                        {note.marketplace} · {new Date(note.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {!note.read && (
                      <button
                        type="button"
                        onClick={() => markNotificationRead?.(note.id)}
                        className="rounded-xl border border-[#DCE2F1] px-3 py-2 text-xs font-semibold text-[#69748F] hover:text-[#252D48]"
                      >
                        Mark read
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleOpenProduct(note)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#46558B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#252D48]"
                    >
                      <Bell size={13} /> Inspect <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
