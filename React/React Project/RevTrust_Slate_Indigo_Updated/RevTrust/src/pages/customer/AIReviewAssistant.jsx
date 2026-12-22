import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  Send,
  Search,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { useReview } from '../../context/ReviewContext';
import EmptyState from '../../components/ui/EmptyState';

function buildRuleBasedAnswer(question, analysis) {
  const q = question.toLowerCase();
  const { productName, marketplace, summary, reviews, sourcePath } = analysis;

  if (q.includes('suspicious') || q.includes('risk') || q.includes('fake') || q.includes('signal')) {
    const flagged = reviews.filter((r) => r.riskScore >= 30);
    const { indicatorSummary } = summary;
    const samples = flagged
      .slice(0, 3)
      .map((r) => `• ${r.reviewer} (${r.rating}/5): "${r.comment.slice(0, 120)}${r.comment.length > 120 ? '...' : ''}" [${r.reasons.join(', ')}]`);

    return {
      title: 'Suspicious Review Indicators (Rule-Based Analysis)',
      basis: 'Calculated from CSV text/rating/date patterns',
      body: [
        `Product Status: ${summary.overallStatus}. Out of ${summary.totalReviews} CSV reviews for ${productName} (${marketplace}), ${flagged.length} review(s) triggered one or more heuristic indicators:`,
        `• Promotional wording: ${indicatorSummary.promotionalWording}`,
        `• Duplicate normalized text: ${indicatorSummary.duplicateOrSimilarText}`,
        `• Short generic 5-star reviews: ${indicatorSummary.shortGenericFiveStar}`,
        `• Same-date clusters: ${indicatorSummary.dateCluster}`,
        ...(samples.length ? ['', 'Sample flagged CSV records:', ...samples] : ['No individual reviews triggered risk flags.']),
      ].join('\n'),
    };
  }

  if (q.includes('sentiment') || q.includes('positive') || q.includes('negative') || q.includes('feedback')) {
    const { sentimentCounts, sentimentSource } = summary;
    const topPos = reviews.filter((r) => r.sentiment === 'Positive').slice(0, 2);
    const topNeg = reviews.filter((r) => r.sentiment === 'Negative').slice(0, 2);

    return {
      title: `Sentiment Summary (${sentimentSource === 'csv' ? 'From CSV Column' : 'Calculated from Ratings'})`,
      basis: sentimentSource === 'csv' ? 'Actual CSV sentiment column' : 'Calculated from CSV ratings',
      body: [
        `Positive: ${sentimentCounts.positive} | Neutral: ${sentimentCounts.neutral} | Negative: ${sentimentCounts.negative}`,
        topPos.length
          ? `\nSample Positive CSV Reviews:\n${topPos.map((r) => `• ${r.reviewer} (${r.rating}/5): "${r.comment.slice(0, 140)}"`).join('\n')}`
          : '',
        topNeg.length
          ? `\nSample Negative CSV Reviews:\n${topNeg.map((r) => `• ${r.reviewer} (${r.rating}/5): "${r.comment.slice(0, 140)}"`).join('\n')}`
          : '\nNo negative reviews found in the matched CSV records.',
      ]
        .filter(Boolean)
        .join('\n'),
    };
  }

  if (q.includes('verified')) {
    const { verifiedPurchase, totalReviews } = summary;
    return {
      title: 'Verified Purchase Breakdown (CSV Metadata)',
      basis: `Direct check of ${sourcePath}`,
      body: verifiedPurchase.available
        ? `Verified purchases: ${verifiedPurchase.verifiedCount} of ${totalReviews}. Unverified: ${verifiedPurchase.unverifiedCount}. Unspecified: ${verifiedPurchase.unknownCount}.`
        : `The preloaded ${marketplace} CSV dataset (${sourcePath}) does not include a verified purchase field for this product.`,
    };
  }

  if (q.includes('status') || q.includes('summary') || q.includes('rating') || q.includes('overview')) {
    return {
      title: `Product Status Overview: ${summary.overallStatus}`,
      basis: `Computed from ${summary.totalReviews} CSV rows`,
      body: [
        `Product: ${productName} (${marketplace})`,
        `Total Reviews (CSV): ${summary.totalReviews}`,
        `Average Rating (Calculated): ${summary.averageRating} / 5`,
        `Rating Breakdown: 5★ (${summary.ratingDistribution[5]}), 4★ (${summary.ratingDistribution[4]}), 3★ (${summary.ratingDistribution[3]}), 2★ (${summary.ratingDistribution[2]}), 1★ (${summary.ratingDistribution[1]})`,
        `Flagged Indicators: ${summary.flaggedCount} review(s)`,
      ].join('\n'),
    };
  }

  // Keyword search inside actual CSV review texts
  const terms = q
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);

  const matching = terms.length
    ? reviews.filter((r) => {
        const hay = `${r.comment} ${r.summary}`.toLowerCase();
        return terms.some((t) => hay.includes(t));
      })
    : [];

  if (matching.length > 0) {
    const quotes = matching
      .slice(0, 4)
      .map((r) => `• ${r.reviewer} (${r.rating}/5 · ${r.date}): "${r.comment.slice(0, 150)}${r.comment.length > 150 ? '...' : ''}"`);
    return {
      title: `Matching CSV Reviews (${matching.length} found)`,
      basis: 'Keyword match across retrieved CSV reviews',
      body: quotes.join('\n'),
    };
  }

  return {
    title: `Dataset Summary for ${productName}`,
    basis: 'Computed from preloaded CSV records',
    body: `No reviews directly matched "${question}". Available summary: ${summary.totalReviews} total CSV reviews, average rating ${summary.averageRating}/5, status "${summary.overallStatus}", with ${summary.flaggedCount} flagged indicator(s). Try asking about "status", "suspicious signals", "sentiment", "verified", or a product feature keyword.`,
  };
}

const PRESET_QUESTIONS = [
  'What is the overall product status and rating summary?',
  'What signals make reviews suspicious here?',
  'Summarize positive and negative feedback',
  'Show verified purchase breakdown',
];

export default function AIReviewAssistant() {
  const { currentAnalysis } = useReview() || {};
  const [question, setQuestion] = useState('');
  const [history, setHistory] = useState([]);

  if (!currentAnalysis) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            AI REVIEW ASSISTANT
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            AI Review Assistant
          </h1>
          <p className="mt-2 text-sm text-[#69748F]">
            Explore rule-based explanations and keyword searches grounded strictly in your analyzed CSV reviews.
          </p>
        </div>

        <EmptyState
          title="No product analysis loaded"
          description="Analyze a product in Product Analyzer first, then review its status and ask questions here."
        />

        <Link
          to="/customer/product-analyzer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#252D48]"
        >
          <Search size={17} /> Go to Product Analyzer
        </Link>
      </div>
    );
  }

  const askQuestion = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const answer = buildRuleBasedAnswer(clean, currentAnalysis);
    setHistory((prev) => [{ id: Date.now(), question: clean, answer }, ...prev]);
    setQuestion('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    askQuestion(question);
  };

  const defaultSummary = buildRuleBasedAnswer('overall product status', currentAnalysis);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[.18em] text-[#46558B]">
            RULE-BASED REVIEW ASSISTANT
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#252D48]">
            AI Review Assistant
          </h1>
          <p className="mt-1 text-sm text-[#69748F]">
            Grounded in retrieved {currentAnalysis.marketplace} CSV reviews for{' '}
            <strong className="text-[#202744]">{currentAnalysis.productName}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/customer/review-intelligence"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE2F1] bg-white px-4 py-2.5 text-xs font-semibold text-[#46558B] hover:bg-[#F5F6FA]"
          >
            <ArrowLeft size={15} /> Back to Review Intelligence
          </Link>
          <Link
            to="/customer/product-analyzer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#252D48]"
          >
            Analyze Another Product
          </Link>
        </div>
      </div>

      {/* Product Status Summary Card */}
      <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9ECF8] text-[#46558B]">
              <Bot size={20} />
            </div>
            <div>
              <h2 className="font-bold text-[#252D48]">{defaultSummary.title}</h2>
              <p className="text-xs text-[#78829A]">{defaultSummary.basis}</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF5EE] px-3 py-1 text-xs font-semibold text-[#159B73]">
            {currentAnalysis.summary.overallStatus === 'Trusted' ? (
              <CheckCircle2 size={14} />
            ) : (
              <AlertTriangle size={14} />
            )}
            {currentAnalysis.summary.overallStatus}
          </span>
        </div>

        <pre className="whitespace-pre-wrap font-sans text-sm leading-6 text-[#4C5675] bg-[#F5F6FA] rounded-xl p-4">
          {defaultSummary.body}
        </pre>
      </div>

      {/* Guided prompts & search input */}
      <div className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm space-y-4">
        <h3 className="font-semibold text-[#252D48]">
          Ask About This Product&apos;s CSV Reviews
        </h3>

        <div className="flex flex-wrap gap-2">
          {PRESET_QUESTIONS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => askQuestion(preset)}
              className="rounded-xl border border-[#DCE2F1] bg-[#F5F6FA] px-3.5 py-2 text-xs font-semibold text-[#46558B] hover:bg-[#E9ECF8] transition"
            >
              {preset}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about ratings, suspicious signals, verified purchases, or search a keyword (e.g. battery)..."
            className="flex-1 rounded-xl border border-[#DCE2F1] px-4 py-3 text-sm outline-none focus:border-[#46558B]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#46558B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#252D48] transition"
          >
            <Send size={16} /> Ask
          </button>
        </form>

        {history.length > 0 && (
          <div className="space-y-4 pt-2">
            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E1E6F1] bg-[#FAFBFD] p-4 space-y-2"
              >
                <p className="text-xs font-bold text-[#46558B]">Q: {item.question}</p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#252D48]">{item.answer.title}</p>
                  <span className="text-[11px] text-[#78829A]">{item.answer.basis}</span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-6 text-[#4C5675]">
                  {item.answer.body}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-[#E9ECF8] rounded-2xl p-4 flex items-start gap-3">
        <Info size={18} className="text-[#46558B] shrink-0 mt-0.5" />
        <p className="text-xs leading-5 text-[#252D48]">
          <strong>Transparency Notice:</strong> Responses above are generated deterministically from the matched CSV records in <code className="bg-white/70 px-1 rounded">{currentAnalysis.sourcePath}</code>. No external AI API or fabricated review data is used.
        </p>
      </div>
    </div>
  );
}
