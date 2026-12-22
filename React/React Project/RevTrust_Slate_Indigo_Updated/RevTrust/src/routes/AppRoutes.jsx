import { Routes, Route, Navigate } from 'react-router-dom';
import RoleLayout from '../layouts/RoleLayout';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRoute from './RoleBasedRoute';

import MonitoringCenter from '../pages/customer/MonitoringCenter';
import ProductAnalyzer from '../pages/customer/ProductAnalyzer';
import AIReviewIntelligence from '../pages/customer/AIReviewIntelligence';
import AIReviewAssistant from '../pages/customer/AIReviewAssistant';
import MarketplaceComparison from '../pages/customer/MarketplaceComparison';
import ReviewInsights from '../pages/customer/ReviewInsights';
import ReviewPatternExplorer from '../pages/customer/ReviewPatternExplorer';
import Notifications from '../pages/customer/Notifications';
import AnalysisHistory from '../pages/customer/AnalysisHistory';

import AdminOverview from '../pages/admin/AdminOverview';
import ReviewMonitoring from '../pages/admin/ReviewMonitoring';
import InvestigationQueue from '../pages/admin/InvestigationQueue';
import DetectionInsights from '../pages/admin/DetectionInsights';
import UserManagement from '../pages/admin/UserManagement';
import AuditLogs from '../pages/admin/AuditLogs';
import SystemAnalytics from '../pages/admin/SystemAnalytics';

import ModeratorOverview from '../pages/moderator/ModeratorOverview';
import AssignedInvestigations from '../pages/moderator/AssignedInvestigations';
import InvestigationDetails from '../pages/moderator/InvestigationDetails';

import LandingPage from '../pages/LandingPage';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleLayout />}>
          <Route path="/customer">
            <Route index element={<Navigate to="monitoring" replace />} />
            <Route path="monitoring" element={<MonitoringCenter />} />
            <Route path="overview" element={<Navigate to="/customer/monitoring" replace />} />
            <Route path="product-analyzer" element={<ProductAnalyzer />} />
            <Route path="csv-upload" element={<Navigate to="/customer/product-analyzer" replace />} />
            <Route path="review-intelligence" element={<AIReviewIntelligence />} />
            <Route path="ai-assistant" element={<AIReviewAssistant />} />
            <Route path="marketplace-comparison" element={<MarketplaceComparison />} />
            <Route path="review-insights" element={<ReviewInsights />} />
            <Route path="pattern-explorer" element={<ReviewPatternExplorer />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="analysis-history" element={<AnalysisHistory />} />
          </Route>

          <Route element={<RoleBasedRoute role="admin" />}>
            <Route path="/admin">
              <Route index element={<AdminOverview />} />
              <Route path="monitoring" element={<ReviewMonitoring />} />
              <Route path="investigations" element={<InvestigationQueue />} />
              <Route path="detection-insights" element={<DetectionInsights />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="audit-logs" element={<AuditLogs />} />
              <Route path="analytics" element={<SystemAnalytics />} />
            </Route>

            <Route path="/moderator">
              <Route index element={<ModeratorOverview />} />
              <Route path="assigned" element={<AssignedInvestigations />} />
              <Route path="details" element={<InvestigationDetails />} />
            </Route>
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<LandingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
