import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  FileText,
  CheckCircle2,
  MessageSquarePlus,
  AlertTriangle,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import RiskBadge from '../../components/reviews/RiskBadge';
import EmptyState from '../../components/ui/EmptyState';

const CASE_STATUSES = ['Open', 'Investigating', 'Resolved', 'Dismissed'];

export default function InvestigationDetails() {
  const { investigations = [], updateInvestigation } = useReview() || {};
  const location = useLocation();
  const [selectedId, setSelectedId] = useState(location.state?.caseId || '');
  const [statusFilter, setStatusFilter] = useState('All');
  const [noteText, setNoteText] = useState('');
  const [feedback, setFeedback] = useState('');

  const filteredCases = useMemo(() => {
    if (statusFilter === 'All') return investigations;
    return investigations.filter((c) => c.status === statusFilter);
  }, [investigations, statusFilter]);

  const activeCase =
    filteredCases.find((c) => c.id === selectedId) ||
    filteredCases[0] ||
    null;

  const handleStatusChange = (nextStatus) => {
    if (!activeCase) return;
    updateInvestigation?.(activeCase.id, { status: nextStatus, noteText });
    setNoteText('');
    setFeedback(`Case ${activeCase.id} updated to "${nextStatus}" and logged to Audit Logs.`);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!activeCase || !noteText.trim()) return;
    updateInvestigation?.(activeCase.id, { status: activeCase.status, noteText });
    setNoteText('');
    setFeedback(`Note saved to ${activeCase.id} and logged to Audit Logs.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
          CASE INVESTIGATION WORKBENCH
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
          Investigation Details
        </h1>
        <p className="mt-2 text-sm text-[#69748F]">
          Inspect flagged product cases created from real-time searches, review CSV evidence, and record decisions.
        </p>
      </div>

      {investigations.length === 0 ? (
        <EmptyState
          title="No investigation cases yet"
          description="Cases are created automatically when searched products trigger risk indicators, or when escalated from Review Detection & Monitoring."
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left: Case Selector List */}
          <div className="rounded-2xl border border-[#E1E6F1] bg-white p-4 shadow-sm space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {['All', ...CASE_STATUSES].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    statusFilter === st
                      ? 'bg-[#46558B] text-white'
                      : 'bg-[#F5F6FA] text-[#69748F]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[540px] overflow-y-auto">
              {filteredCases.map((c) => {
                const isSelected = activeCase?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(c.id);
                      setFeedback('');
                    }}
                    className={`w-full rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-[#46558B] bg-[#E9ECF8]'
                        : 'border-[#EEF1F8] bg-[#FAFBFD] hover:border-[#7185C1]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#46558B]">{c.id}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#252D48]">
                        {c.status}
                      </span>
                    </div>
                    <p className="mt-1.5 truncate text-sm font-bold text-[#202744]">
                      {c.productName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#69748F]">
                      {c.marketplace} · {c.flaggedCount} flagged / {c.totalReviews} reviews
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Case Evidence & Controls */}
          <div className="lg:col-span-2 rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-6">
            {!activeCase ? (
              <p className="text-sm text-[#78829A]">Select a case to view its details.</p>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EEF1F8] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <FileText size={18} className="text-[#46558B]" />
                      <span className="font-mono text-xs font-bold text-[#46558B]">
                        {activeCase.id}
                      </span>
                      <span className="rounded-full bg-[#F5F6FA] px-2.5 py-0.5 text-xs font-semibold text-[#252D48]">
                        {activeCase.marketplace}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-[#252D48]">
                      {activeCase.productName}
                    </h2>
                    <p className="mt-1 text-xs text-[#69748F]">
                      Avg Rating: {activeCase.averageRating}/5 · Flagged Reviews: {activeCase.flaggedCount} of {activeCase.totalReviews}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {CASE_STATUSES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => handleStatusChange(st)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                          activeCase.status === st
                            ? 'bg-[#252D48] text-white'
                            : 'border border-[#DCE2F1] text-[#69748F] hover:text-[#252D48]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {feedback && (
                  <div className="flex items-center gap-2 rounded-xl bg-[#DDF5EE] px-4 py-3 text-xs font-semibold text-[#159B73]">
                    <CheckCircle2 size={16} /> {feedback}
                  </div>
                )}

                {/* Signals Summary */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="rounded-xl bg-[#F5F6FA] p-3">
                    <p className="text-[#69748F]">Promotional</p>
                    <p className="mt-1 text-lg font-bold text-[#202744]">
                      {activeCase.signals?.promotionalWording || 0}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F5F6FA] p-3">
                    <p className="text-[#69748F]">Duplicate Text</p>
                    <p className="mt-1 text-lg font-bold text-[#202744]">
                      {activeCase.signals?.duplicateOrSimilarText || 0}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F5F6FA] p-3">
                    <p className="text-[#69748F]">Short 5-Star</p>
                    <p className="mt-1 text-lg font-bold text-[#202744]">
                      {activeCase.signals?.shortGenericFiveStar || 0}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F5F6FA] p-3">
                    <p className="text-[#69748F]">Date Clusters</p>
                    <p className="mt-1 text-lg font-bold text-[#202744]">
                      {activeCase.signals?.dateCluster || 0}
                    </p>
                  </div>
                </div>

                {/* CSV Evidence Reviews */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-[#252D48] flex items-center gap-2">
                    <AlertTriangle size={16} className="text-[#E88B32]" />
                    CSV Evidence Reviews ({(activeCase.evidenceReviews || []).length})
                  </h3>

                  <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {(activeCase.evidenceReviews || []).map((rev, idx) => (
                      <div
                        key={`${rev.id}-${idx}`}
                        className="rounded-xl border border-[#EEF1F8] bg-[#FAFBFD] p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#202744]">
                            {rev.reviewer} · {rev.rating}/5 · {rev.date}
                          </p>
                          <RiskBadge score={rev.riskScore} />
                        </div>
                        <p className="text-xs leading-5 text-[#69748F]">
                          {rev.comment.slice(0, 220)}
                          {rev.comment.length > 220 ? '...' : ''}
                        </p>
                        {rev.reasons?.length > 0 && (
                          <p className="text-[11px] font-medium text-[#46558B]">
                            {rev.reasons.join(' · ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Moderator Notes */}
                <form onSubmit={handleAddNote} className="space-y-3 border-t border-[#EEF1F8] pt-4">
                  <label className="block text-xs font-bold text-[#252D48]">
                    Add Investigation Note
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="Record your finding or decision rationale..."
                      className="flex-1 rounded-xl border border-[#DCE2F1] px-3.5 py-2.5 text-sm outline-none focus:border-[#46558B]"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#46558B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#252D48]"
                    >
                      <MessageSquarePlus size={15} /> Save Note
                    </button>
                  </div>

                  {activeCase.notes?.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {activeCase.notes.map((n) => (
                        <div key={n.id} className="rounded-xl bg-[#F5F6FA] px-3.5 py-2.5 text-xs">
                          <span className="font-bold text-[#202744]">{n.author}: </span>
                          <span className="text-[#4C5675]">{n.text}</span>
                          <span className="ml-2 text-[10px] text-[#929BB0]">
                            ({new Date(n.createdAt).toLocaleString()})
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
