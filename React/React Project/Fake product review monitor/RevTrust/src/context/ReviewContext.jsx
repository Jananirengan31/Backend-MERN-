import { createContext, useContext, useEffect, useState } from 'react';
import { getItems, saveItems } from '../services/storageService';
import { AUDIT_STORAGE_KEY, appendAuditLog } from '../services/authService';
import { useAuth } from './AuthContext';

const HISTORY_KEY = 'revtrust_search_history_v2';
const NOTIFICATIONS_KEY = 'revtrust_notifications_v2';
const INVESTIGATIONS_KEY = 'revtrust_investigations_v2';

const ReviewContext = createContext(null);

export function ReviewProvider({ children }) {
  const { user } = useAuth() || {};
  const [items, setItems] = useState([]);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [analysisHistory, setAnalysisHistory] = useState(() => getItems(HISTORY_KEY, []));
  const [notifications, setNotifications] = useState(() => getItems(NOTIFICATIONS_KEY, []));
  const [investigations, setInvestigations] = useState(() => getItems(INVESTIGATIONS_KEY, []));
  const [auditLogs, setAuditLogs] = useState(() => getItems(AUDIT_STORAGE_KEY, []));

  useEffect(() => {
    const syncAudit = () => setAuditLogs(getItems(AUDIT_STORAGE_KEY, []));
    window.addEventListener('revtrust-audit-updated', syncAudit);
    return () => window.removeEventListener('revtrust-audit-updated', syncAudit);
  }, []);

  const actorName = user?.name || 'Customer';

  const recordAnalysis = (analysis) => {
    if (!analysis || analysis.status !== 'success') return;
    setCurrentAnalysis(analysis);
    setItems(analysis.reviews || []);

    const flaggedReviews = (analysis.reviews || []).filter((r) => r.riskScore >= 30);
    const evidenceReviews = (flaggedReviews.length ? flaggedReviews : analysis.reviews || []).slice(0, 25);

    const historyEntry = {
      id: analysis.id,
      query: analysis.query,
      productName: analysis.productName,
      productId: analysis.productId,
      marketplace: analysis.marketplace,
      category: analysis.category,
      sourcePath: analysis.sourcePath,
      analyzedAt: analysis.analyzedAt,
      summary: analysis.summary,
      evidenceReviews,
    };

    const nextHistory = [
      historyEntry,
      ...analysisHistory.filter(
        (h) =>
          !(
            h.marketplace === historyEntry.marketplace &&
            h.productName.toLowerCase() === historyEntry.productName.toLowerCase()
          )
      ),
    ].slice(0, 40);
    saveItems(HISTORY_KEY, nextHistory);
    setAnalysisHistory(nextHistory);

    const isAlert = analysis.summary.overallStatus !== 'Trusted';
    const note = {
      id: `note-${analysis.id}`,
      analysisId: analysis.id,
      productName: analysis.productName,
      query: analysis.query,
      marketplace: analysis.marketplace,
      title: isAlert
        ? `${analysis.summary.overallStatus}: ${analysis.productName}`
        : `Analysis Complete: ${analysis.productName}`,
      message: isAlert
        ? `${analysis.summary.flaggedCount} of ${analysis.summary.totalReviews} reviews triggered calculated risk indicators (Avg ${analysis.summary.averageRating}/5).`
        : `Analyzed ${analysis.summary.totalReviews} ${analysis.marketplace} reviews with no high-risk clusters (Avg ${analysis.summary.averageRating}/5).`,
      priority:
        analysis.summary.overallStatus === 'High Alert'
          ? 'High'
          : analysis.summary.overallStatus === 'Needs Review'
          ? 'Medium'
          : 'Low',
      read: false,
      createdAt: analysis.analyzedAt,
    };
    const nextNotes = [note, ...notifications].slice(0, 50);
    saveItems(NOTIFICATIONS_KEY, nextNotes);
    setNotifications(nextNotes);

    if (analysis.summary.flaggedCount > 0 || isAlert) {
      const existingIdx = investigations.findIndex(
        (inv) =>
          inv.marketplace === analysis.marketplace &&
          inv.productName.toLowerCase() === analysis.productName.toLowerCase()
      );
      const caseObj = {
        id: existingIdx >= 0 ? investigations[existingIdx].id : `INV-${String(Date.now()).slice(-5)}`,
        productName: analysis.productName,
        productId: analysis.productId,
        query: analysis.query,
        marketplace: analysis.marketplace,
        priority: analysis.summary.overallStatus === 'High Alert' ? 'High' : 'Medium',
        status: existingIdx >= 0 ? investigations[existingIdx].status : 'Open',
        flaggedCount: analysis.summary.flaggedCount,
        totalReviews: analysis.summary.totalReviews,
        averageRating: analysis.summary.averageRating,
        signals: analysis.summary.indicatorSummary,
        evidenceReviews,
        notes: existingIdx >= 0 ? investigations[existingIdx].notes || [] : [],
        updatedAt: analysis.analyzedAt,
      };
      const nextInv =
        existingIdx >= 0
          ? investigations.map((inv, idx) => (idx === existingIdx ? caseObj : inv))
          : [caseObj, ...investigations];
      saveItems(INVESTIGATIONS_KEY, nextInv);
      setInvestigations(nextInv);
    }

    appendAuditLog({
      action: 'Product Analyzed',
      module: 'Product Analyzer',
      actor: actorName,
      details: `${analysis.marketplace}: "${analysis.productName}" (${analysis.summary.totalReviews} reviews, ${analysis.summary.overallStatus})`,
      status: 'Completed',
    });
  };

  const openInvestigationForProduct = (productEntry) => {
    if (!productEntry) return null;
    const existing = investigations.find(
      (inv) =>
        inv.marketplace === productEntry.marketplace &&
        inv.productName.toLowerCase() === productEntry.productName.toLowerCase()
    );
    if (existing) return existing;

    const newCase = {
      id: `INV-${String(Date.now()).slice(-5)}`,
      productName: productEntry.productName,
      productId: productEntry.productId || '',
      query: productEntry.query || productEntry.productName,
      marketplace: productEntry.marketplace,
      priority: productEntry.summary?.overallStatus === 'High Alert' ? 'High' : 'Medium',
      status: 'Open',
      flaggedCount: productEntry.summary?.flaggedCount || 0,
      totalReviews: productEntry.summary?.totalReviews || 0,
      averageRating: productEntry.summary?.averageRating || 0,
      signals: productEntry.summary?.indicatorSummary || {},
      evidenceReviews: productEntry.evidenceReviews || [],
      notes: [],
      updatedAt: new Date().toISOString(),
    };

    const nextInv = [newCase, ...investigations];
    saveItems(INVESTIGATIONS_KEY, nextInv);
    setInvestigations(nextInv);

    appendAuditLog({
      action: 'Investigation Created',
      module: 'Review Monitoring',
      actor: actorName,
      details: `Opened ${newCase.id} for ${newCase.productName} (${newCase.marketplace})`,
      status: 'Completed',
    });

    return newCase;
  };

  const updateInvestigation = (caseId, { status, noteText }) => {
    const nextInv = investigations.map((inv) => {
      if (inv.id !== caseId) return inv;
      const nextNotes = noteText?.trim()
        ? [
            {
              id: `n-${Date.now()}`,
              author: actorName,
              text: noteText.trim(),
              createdAt: new Date().toISOString(),
            },
            ...(inv.notes || []),
          ]
        : inv.notes || [];
      return {
        ...inv,
        status: status || inv.status,
        notes: nextNotes,
        updatedAt: new Date().toISOString(),
      };
    });
    saveItems(INVESTIGATIONS_KEY, nextInv);
    setInvestigations(nextInv);

    appendAuditLog({
      action: 'Investigation Updated',
      module: 'Investigation Details',
      actor: actorName,
      details: `${caseId} -> Status: ${status}${noteText?.trim() ? ` | Note added` : ''}`,
      status: 'Completed',
    });
  };

  const markNotificationRead = (id) => {
    const next = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    saveItems(NOTIFICATIONS_KEY, next);
    setNotifications(next);
  };

  const markAllNotificationsRead = () => {
    const next = notifications.map((n) => ({ ...n, read: true }));
    saveItems(NOTIFICATIONS_KEY, next);
    setNotifications(next);
  };

  const clearNotifications = () => {
    saveItems(NOTIFICATIONS_KEY, []);
    setNotifications([]);
  };

  const clearHistory = () => {
    saveItems(HISTORY_KEY, []);
    setAnalysisHistory([]);
    setCurrentAnalysis(null);
    setItems([]);
    appendAuditLog({
      action: 'Analysis History Cleared',
      module: 'Analysis History',
      actor: actorName,
      details: 'Cleared searched product history',
      status: 'Completed',
    });
  };

  return (
    <ReviewContext.Provider
      value={{
        items,
        setItems,
        currentAnalysis,
        setCurrentAnalysis,
        analysisHistory,
        notifications,
        investigations,
        auditLogs,
        recordAnalysis,
        openInvestigationForProduct,
        updateInvestigation,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        clearHistory,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}

export const useReview = () => useContext(ReviewContext);
