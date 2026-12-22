import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Star,
  AlertTriangle,
  CheckCircle2,
  MessageSquareText,
  ArrowRight,
  PauseCircle,
  Loader2,
  Search,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import StatCard from '../../components/dashboard/StatCard';
import RatingChart from '../../components/charts/RatingChart';
import SentimentChart from '../../components/charts/SentimentChart';
import RiskChart from '../../components/charts/RiskChart';
import ReviewTable from '../../components/reviews/ReviewTable';
import EmptyState from '../../components/ui/EmptyState';

export default function AIReviewIntelligence() {
  const { currentAnalysis } = useReview() || {};
  const location = useLocation();
  const navigate = useNavigate();

  const cameFromAnalyzer = Boolean(location.state?.fromAnalyzer);
  const [statusStep, setStatusStep] = useState(cameFromAnalyzer ? 'evaluating' : 'finished');
  const [autoNavigate, setAutoNavigate] = useState(cameFromAnalyzer);

  useEffect(() => {
    if (!currentAnalysis || !cameFromAnalyzer || !autoNavigate) return;

    const finishTimer = setTimeout(() => {
      setStatusStep('finished');
    }, 900);

    const navTimer = setTimeout(() => {
      navigate('/customer/ai-assistant', {
        state: { fromIntelligence: true, analysisId: currentAnalysis.id },
      });
    }, 2600);

    return () => {
      clearTimeout(finishTimer);
      clearTimeout(navTimer);
    };
  }, [currentAnalysis, cameFromAnalyzer, autoNavigate, navigate]);

  if (!currentAnalysis) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            REVIEW INTELLIGENCE
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            Product Status & Review Intelligence
          </h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Analyze a product from the preloaded Amazon or Flipkart CSV datasets to view product status, sentiment, rating breakdown, and suspicious indicators.
          </p>
        </div>

        <EmptyState
          title="No product analyzed yet"
          description="Use Product Analyzer to select Amazon or Flipkart and analyze a product from the preloaded CSV datasets."
        />

        <Link
          to="/customer/product-analyzer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#252D48] transition"
        >
          <Search size={17} />
          Go to Product Analyzer
        </Link>
      </div>
    );
  }

  const { productName, productId, marketplace, sourcePath, summary, reviews } =
    currentAnalysis;
  const {
    totalReviews,
    averageRating,
    ratingDistribution,
    sentimentCounts,
    sentimentSource,
    riskCounts,
    flaggedCount,
    overallStatus,
    indicatorSummary,
    verifiedPurchase,
  } = summary;

  const statusStyles =
    overallStatus === 'High Alert'
      ? 'bg-[#FFE2E4] text-[#DC5264]'
      : overallStatus === 'Needs Review'
      ? 'bg-[#FFE9D9] text-[#E88B32]'
      : 'bg-[#DDF5EE] text-[#159B73]';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            REVIEW INTELLIGENCE · {marketplace.toUpperCase()} CSV
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            {productName}
          </h1>
          <p className="mt-1 text-sm text-[#69748F]">
            {productId ? `Product ID: ${productId} · ` : ''}
            Source: <code className="text-xs bg-white px-1.5 py-0.5 rounded border border-[#E1E6F1]">{sourcePath}</code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className={`rounded-full px-4 py-1.5 text-xs font-bold ${statusStyles}`}>
            Product Status: {overallStatus}
          </span>
          <Link
            to="/customer/ai-assistant"
            className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#252D48] transition"
          >
            AI Review Assistant <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Product status processing banner & auto-navigation to AI Review Assistant */}
      {cameFromAnalyzer && (
        <div className="rounded-2xl border border-[#DCE2F1] bg-white p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {statusStep === 'evaluating' && autoNavigate ? (
              <Loader2 size={20} className="animate-spin text-[#46558B]" />
            ) : (
              <CheckCircle2 size={20} className="text-[#159B73]" />
            )}
            <div>
              <p className="text-sm font-semibold text-[#252D48]">
                {statusStep === 'evaluating' && autoNavigate
                  ? 'Evaluating product status and review indicators...'
                  : autoNavigate
                  ? 'Product status evaluation finished — navigating to AI Review Assistant...'
                  : 'Product status evaluation complete.'}
              </p>
              <p className="text-xs text-[#69748F]">
                CSV records loaded: {totalReviews} matching review(s) · Status: {overallStatus}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {autoNavigate && (
              <button
                type="button"
                onClick={() => setAutoNavigate(false)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2F1] px-3 py-2 text-xs font-semibold text-[#46558B] hover:bg-[#F5F6FA]"
              >
                <PauseCircle size={14} /> Stay on Review Intelligence
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('/customer/ai-assistant')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#46558B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#252D48]"
            >
              Open AI Review Assistant <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Matching Reviews"
          value={totalReviews}
          description="Actual records from CSV dataset"
          icon={MessageSquareText}
        />
        <StatCard
          title="Average Rating"
          value={`${averageRating} / 5`}
          description="Calculated from CSV ratings"
          icon={Star}
        />
        <StatCard
          title="Flagged Reviews"
          value={flaggedCount}
          description="Calculated rule-based indicators"
          icon={AlertTriangle}
        />
        <StatCard
          title="Verified Purchases"
          value={
            verifiedPurchase.available
              ? `${verifiedPurchase.verifiedCount} / ${totalReviews}`
              : 'Not in CSV'
          }
          description={
            verifiedPurchase.available
              ? `${verifiedPurchase.unverifiedCount} unverified in CSV`
              : 'Verified column not present in dataset'
          }
          icon={ShieldCheck}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <RatingChart distribution={ratingDistribution} totalReviews={totalReviews} />
        <SentimentChart
          sentiment={sentimentCounts}
          totalReviews={totalReviews}
          sentimentSource={sentimentSource}
        />
        <RiskChart riskCounts={riskCounts} totalReviews={totalReviews} />
      </div>

      {/* Suspicious Indicators + Verified Purchase Details */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-[#252D48]">
              Suspicious Review Indicators
            </h3>
            <span className="rounded-full bg-[#F5F6FA] px-2.5 py-1 text-[11px] font-medium text-[#69748F]">
              Calculated Heuristics
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#F5F6FA] p-3">
              <p className="text-[#69748F]">Promotional Wording</p>
              <p className="mt-1 text-lg font-bold text-[#202744]">
                {indicatorSummary.promotionalWording}
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F6FA] p-3">
              <p className="text-[#69748F]">Duplicate Text</p>
              <p className="mt-1 text-lg font-bold text-[#202744]">
                {indicatorSummary.duplicateOrSimilarText}
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F6FA] p-3">
              <p className="text-[#69748F]">Short 5-Star Reviews</p>
              <p className="mt-1 text-lg font-bold text-[#202744]">
                {indicatorSummary.shortGenericFiveStar}
              </p>
            </div>
            <div className="rounded-xl bg-[#F5F6FA] p-3">
              <p className="text-[#69748F]">Same-Date Clusters</p>
              <p className="mt-1 text-lg font-bold text-[#202744]">
                {indicatorSummary.dateCluster}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E7F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-[#252D48]">
              Verified Purchase & Dataset Provenance
            </h3>
            <span className="rounded-full bg-[#F5F6FA] px-2.5 py-1 text-[11px] font-medium text-[#69748F]">
              Actual CSV Metadata
            </span>
          </div>
          <div className="mt-4 space-y-2.5 text-sm text-[#4C5675]">
            {verifiedPurchase.available ? (
              <>
                <p>
                  <strong>Verified purchases:</strong> {verifiedPurchase.verifiedCount}
                </p>
                <p>
                  <strong>Unverified purchases:</strong> {verifiedPurchase.unverifiedCount}
                </p>
                {verifiedPurchase.unknownCount > 0 && (
                  <p>
                    <strong>Unspecified:</strong> {verifiedPurchase.unknownCount}
                  </p>
                )}
              </>
            ) : (
              <p className="text-[#69748F]">
                The loaded CSV file does not include a verified purchase column for these records.
              </p>
            )}
            <p className="pt-2 border-t border-[#EEF1F8] text-xs text-[#78829A]">
              Note: CSV fields (reviewer, rating, review text, date, verified status) are read directly from <code className="bg-[#F5F6FA] px-1 rounded">{sourcePath}</code>. Risk scores and product status are rule-based calculations, not proof of fake reviews.
            </p>
          </div>
        </div>
      </div>

      {/* Review List */}
      <ReviewTable reviews={reviews} />
    </div>
  );
}
