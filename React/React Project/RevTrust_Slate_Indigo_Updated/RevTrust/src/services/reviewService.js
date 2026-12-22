import Papa from 'papaparse';
import { getItems, saveItems } from './storageService.js';
import { normalizeText } from '../utils/similarity.js';

export const DATASET_PATHS = {
  amazon: '/datasets/amazon_reviews.csv',
  flipkart: '/datasets/flipkart_reviews.csv',
};

// In-memory cache only (never stores original CSV datasets in localStorage)
const datasetCache = new Map();
const inflightLoads = new Map();

const COLUMN_ALIASES = {
  productId: [
    'product_id',
    'productid',
    'asin',
    'pid',
    'sku',
    'item_id',
    'itemid',
    'id',
  ],
  productName: [
    'product_name',
    'productname',
    'product',
    'product_title',
    'producttitle',
    'item_name',
    'itemname',
    'name',
    'title',
    'item',
  ],
  reviewer: [
    'reviewer',
    'reviewer_name',
    'reviewername',
    'review_author',
    'reviewauthor',
    'user',
    'username',
    'user_name',
    'author',
    'customer',
    'customer_name',
    'customername',
    'profile_name',
  ],
  rating: [
    'rating',
    'rate',
    'stars',
    'star',
    'score',
    'overall',
    'review_rating',
    'reviewrating',
    'ratings',
  ],
  reviewText: [
    'review_text',
    'reviewtext',
    'review_content',
    'reviewcontent',
    'review',
    'reviews',
    'comment',
    'comments',
    'text',
    'body',
    'content',
    'review_body',
    'reviewbody',
    'description',
  ],
  productUrl: [
    'product_url',
    'producturl',
    'url',
    'link',
  ],
  summary: [
    'summary',
    'review_summary',
    'reviewsummary',
    'review_title',
    'reviewtitle',
    'headline',
    'heading',
    'short_review',
  ],
  reviewDate: [
    'review_date',
    'reviewdate',
    'date',
    'review_time',
    'reviewtime',
    'time',
    'timestamp',
    'created_at',
    'createdat',
  ],
  sentiment: [
    'sentiment',
    'sentiment_label',
    'sentimentlabel',
    'polarity',
    'label',
  ],
  verifiedPurchase: [
    'verified_purchase',
    'verifiedpurchase',
    'verified',
    'is_verified',
    'isverified',
    'verified_buyer',
    'verifiedbuyer',
  ],
};

const PROMOTIONAL_TERMS = [
  'excellent product',
  'best product ever',
  'must buy',
  '100% recommended',
  'worth every penny',
  'awesome product',
  'value for money',
  'highly recommended',
];

function normalizeMarketplaceKey(marketplace = '') {
  const key = String(marketplace).trim().toLowerCase();
  if (key === 'amazon' || key === 'flipkart') return key;
  return null;
}

function formatMarketplaceLabel(key) {
  return key === 'flipkart' ? 'Flipkart' : 'Amazon';
}

function normalizeRowKeys(row) {
  const mapped = {};
  Object.keys(row || {}).forEach((rawKey) => {
    const cleanKey = rawKey.trim().toLowerCase();
    const snakeKey = cleanKey.replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    const value = row[rawKey];
    if (!(cleanKey in mapped)) mapped[cleanKey] = value;
    if (!(snakeKey in mapped)) mapped[snakeKey] = value;
  });
  return mapped;
}

function pickField(mappedRow, aliases) {
  for (const alias of aliases) {
    if (alias in mappedRow && mappedRow[alias] !== undefined && mappedRow[alias] !== null) {
      const val = String(mappedRow[alias]).trim();
      if (val !== '') return val;
    }
  }
  return '';
}

function parseRating(rawRating) {
  if (rawRating === undefined || rawRating === null || rawRating === '') return null;
  const str = String(rawRating).trim();
  const direct = Number(str);
  if (Number.isFinite(direct) && direct >= 1 && direct <= 5) {
    return Number(direct.toFixed(2));
  }
  const match = str.match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const extracted = Number(match[1]);
  if (Number.isFinite(extracted) && extracted >= 1 && extracted <= 5) {
    return Number(extracted.toFixed(2));
  }
  return null;
}

function parseVerifiedPurchase(rawValue) {
  if (!rawValue) return null;
  const normalized = String(rawValue).trim().toLowerCase();
  if (['true', 'yes', 'y', '1', 'verified', 'verified purchase', 'certified buyer'].includes(normalized)) {
    return true;
  }
  if (['false', 'no', 'n', '0', 'unverified', 'not verified'].includes(normalized)) {
    return false;
  }
  return null;
}

function normalizeCsvSentiment(rawValue) {
  if (!rawValue) return null;
  const val = String(rawValue).trim().toLowerCase();
  if (['positive', 'pos', '1', 'good'].includes(val)) return 'Positive';
  if (['negative', 'neg', '-1', 'bad'].includes(val)) return 'Negative';
  if (['neutral', 'neu', '0', 'mixed'].includes(val)) return 'Neutral';
  return null;
}

function calculateSentimentFromRating(rating) {
  if (rating >= 4) return 'Positive';
  if (rating >= 3) return 'Neutral';
  return 'Negative';
}

function extractProductIdFromUrl(url) {
  if (!url) return '';
  const match = String(url).match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
  return match ? match[1].toUpperCase() : '';
}

function normalizeReviewRow(rawRow, index, marketplaceKey) {
  const mapped = normalizeRowKeys(rawRow);
  const productUrl = pickField(mapped, COLUMN_ALIASES.productUrl);
  const productId = pickField(mapped, COLUMN_ALIASES.productId) || extractProductIdFromUrl(productUrl);
  const productName = pickField(mapped, COLUMN_ALIASES.productName);
  const reviewer = pickField(mapped, COLUMN_ALIASES.reviewer) || 'Anonymous';
  const rawRating = pickField(mapped, COLUMN_ALIASES.rating);
  const rating = parseRating(rawRating);
  const rawReviewText = pickField(mapped, COLUMN_ALIASES.reviewText);
  const rawSummary = pickField(mapped, COLUMN_ALIASES.summary);
  const reviewDate = pickField(mapped, COLUMN_ALIASES.reviewDate);
  const csvSentiment = normalizeCsvSentiment(pickField(mapped, COLUMN_ALIASES.sentiment));
  const verifiedPurchase = parseVerifiedPurchase(pickField(mapped, COLUMN_ALIASES.verifiedPurchase));

  // Some datasets (e.g., Flipkart Dataset-SA) store the short headline in "Review"
  // and the full review body in "Summary". Keep the longer field as primary text
  // while preserving the other as summary when both exist.
  let reviewText = rawReviewText;
  let summary = rawSummary;
  if (rawReviewText && rawSummary && rawSummary.length > rawReviewText.length * 1.5 && rawReviewText.length <= 40) {
    reviewText = rawSummary;
    summary = rawReviewText;
  }

  const effectiveText = reviewText || summary;
  if (!effectiveText || rating === null) {
    return null;
  }

  const calculatedSentiment = calculateSentimentFromRating(rating);
  const finalSentiment = csvSentiment || calculatedSentiment;
  const marketplaceLabel = formatMarketplaceLabel(marketplaceKey);

  return {
    id: `${marketplaceKey}-${index + 1}`,
    marketplace: marketplaceLabel,
    productId,
    productName,
    product: productName || productId || 'Unspecified Product',
    reviewer,
    rating,
    reviewText: effectiveText,
    comment: effectiveText,
    summary,
    reviewDate: reviewDate || 'Not provided',
    date: reviewDate || 'Not provided',
    csvSentiment,
    calculatedSentiment,
    sentiment: finalSentiment,
    sentimentSource: csvSentiment ? 'csv' : 'calculated',
    verifiedPurchase,
  };
}

/**
 * Loads, parses, normalizes, and caches a preloaded marketplace CSV dataset.
 * Cached in memory so repeated searches do not re-fetch or re-parse the CSV.
 */
export async function loadMarketplaceDataset(marketplace, { forceReload = false } = {}) {
  const key = normalizeMarketplaceKey(marketplace);
  if (!key) {
    throw new Error('Please select a valid marketplace (Amazon or Flipkart).');
  }

  if (!forceReload && datasetCache.has(key)) {
    return datasetCache.get(key);
  }

  if (!forceReload && inflightLoads.has(key)) {
    return inflightLoads.get(key);
  }

  const sourcePath = DATASET_PATHS[key];
  const loadPromise = (async () => {
    const response = await fetch(sourcePath, { cache: forceReload ? 'no-cache' : 'default' });
    if (!response.ok) {
      throw new Error(`Failed to load ${formatMarketplaceLabel(key)} dataset (${response.status}).`);
    }

    const rawText = await response.text();
    const trimmed = rawText.replace(/^\uFEFF/, '').trim();

    if (!trimmed) {
      const emptyResult = {
        marketplace: formatMarketplaceLabel(key),
        sourcePath,
        reviews: [],
        totalRows: 0,
        invalidRows: 0,
        duplicateRows: 0,
        emptyDataset: true,
        columns: [],
        loadedAt: new Date().toISOString(),
      };
      datasetCache.set(key, emptyResult);
      return emptyResult;
    }

    if (/^<!doctype\s+html|^<html/i.test(trimmed)) {
      throw new Error(
        `Dataset file ${sourcePath} was not found in public/datasets/.`
      );
    }

    const parsed = Papa.parse(trimmed, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim(),
    });

    if (parsed.errors?.length && (!parsed.data || parsed.data.length === 0)) {
      throw new Error(`Unable to parse ${sourcePath}: ${parsed.errors[0].message}`);
    }

    const rows = parsed.data || [];
    const seenKeys = new Set();
    const normalizedReviews = [];
    let invalidRows = 0;
    let duplicateRows = 0;

    rows.forEach((row, index) => {
      const normalized = normalizeReviewRow(row, index, key);
      if (!normalized) {
        invalidRows += 1;
        return;
      }

      const dedupeKey = [
        key,
        normalized.productId.toLowerCase(),
        normalized.productName.toLowerCase(),
        normalized.reviewer.toLowerCase(),
        normalized.rating,
        normalized.reviewDate.toLowerCase(),
        normalized.summary.toLowerCase(),
        normalized.reviewText.toLowerCase(),
      ].join('::');

      if (seenKeys.has(dedupeKey)) {
        duplicateRows += 1;
        return;
      }

      seenKeys.add(dedupeKey);
      normalizedReviews.push(normalized);
    });

    const result = {
      marketplace: formatMarketplaceLabel(key),
      sourcePath,
      reviews: normalizedReviews,
      totalRows: rows.length,
      invalidRows,
      duplicateRows,
      emptyDataset: normalizedReviews.length === 0,
      columns: parsed.meta?.fields || [],
      loadedAt: new Date().toISOString(),
    };

    datasetCache.set(key, result);
    return result;
  })();

  inflightLoads.set(key, loadPromise);
  try {
    return await loadPromise;
  } finally {
    inflightLoads.delete(key);
  }
}

export function clearDatasetCache(marketplace) {
  if (!marketplace) {
    datasetCache.clear();
    return;
  }
  const key = normalizeMarketplaceKey(marketplace);
  if (key) datasetCache.delete(key);
}

export function getCachedProducts(marketplace) {
  const key = normalizeMarketplaceKey(marketplace);
  if (!key || !datasetCache.has(key)) return [];
  const { reviews } = datasetCache.get(key);
  const seen = new Map();
  reviews.forEach((r) => {
    const label = r.productName || r.productId;
    if (label && !seen.has(label.toLowerCase())) {
      seen.set(label.toLowerCase(), {
        productName: r.productName,
        productId: r.productId,
      });
    }
  });
  return Array.from(seen.values());
}

function enrichSuspiciousSignals(matchedReviews) {
  const textCounts = new Map();
  const dateCounts = new Map();

  matchedReviews.forEach((review) => {
    const norm = normalizeText(review.reviewText);
    if (norm) {
      textCounts.set(norm, (textCounts.get(norm) || 0) + 1);
    }
    if (review.reviewDate && review.reviewDate !== 'Not provided') {
      dateCounts.set(review.reviewDate, (dateCounts.get(review.reviewDate) || 0) + 1);
    }
  });

  const fiveStarCount = matchedReviews.filter((r) => r.rating >= 4.5).length;
  const highFiveStarConcentration =
    matchedReviews.length >= 5 && fiveStarCount / matchedReviews.length >= 0.85;

  const indicatorSummary = {
    promotionalWording: 0,
    duplicateOrSimilarText: 0,
    shortGenericFiveStar: 0,
    dateCluster: 0,
    sentimentMismatch: 0,
  };

  const analyzedReviews = matchedReviews.map((review) => {
    const reasons = [];
    let riskScore = 10;
    const lowerText = review.reviewText.toLowerCase();
    const normText = normalizeText(review.reviewText);

    if (PROMOTIONAL_TERMS.some((term) => lowerText.includes(term))) {
      reasons.push('Contains common promotional phrasing');
      riskScore += 25;
      indicatorSummary.promotionalWording += 1;
    }

    if (normText && (textCounts.get(normText) || 0) > 1) {
      reasons.push('Identical normalized review wording appears multiple times');
      riskScore += 35;
      indicatorSummary.duplicateOrSimilarText += 1;
    }

    if (review.rating >= 4.5 && Math.max(review.reviewText.length, (review.summary || '').length) < 18) {
      reasons.push('Very short high-rating review');
      riskScore += 20;
      indicatorSummary.shortGenericFiveStar += 1;
    }

    if (
      review.reviewDate !== 'Not provided' &&
      matchedReviews.length >= 5 &&
      (dateCounts.get(review.reviewDate) || 0) / matchedReviews.length >= 0.4
    ) {
      reasons.push('Part of a same-date review cluster');
      riskScore += 15;
      indicatorSummary.dateCluster += 1;
    }

    if (review.csvSentiment && review.csvSentiment !== review.calculatedSentiment) {
      reasons.push(`CSV sentiment (${review.csvSentiment}) differs from rating (${review.rating}/5)`);
      riskScore += 15;
      indicatorSummary.sentimentMismatch += 1;
    }

    const boundedScore = Math.min(95, riskScore);
    const riskLevel = boundedScore >= 60 ? 'High' : boundedScore >= 30 ? 'Medium' : 'Low';

    return {
      ...review,
      riskScore: boundedScore,
      riskLevel,
      reasons,
    };
  });

  return {
    analyzedReviews,
    indicatorSummary,
    highFiveStarConcentration,
  };
}

/**
 * Filters reviews for a marketplace + product query and computes transparent analysis results.
 */
export async function analyzeProductFromDataset({ marketplace, query, category = '', forceReload = false }) {
  const key = normalizeMarketplaceKey(marketplace);
  if (!key) {
    return {
      status: 'error',
      message: 'Please select Amazon or Flipkart as the marketplace.',
    };
  }

  const trimmedQuery = String(query || '').trim();
  if (!trimmedQuery) {
    return {
      status: 'error',
      message: 'Please enter a product name or product ID to analyze.',
    };
  }

  const dataset = await loadMarketplaceDataset(key, { forceReload });

  if (dataset.emptyDataset) {
    return {
      status: 'empty_dataset',
      marketplace: dataset.marketplace,
      sourcePath: dataset.sourcePath,
      message: `The preloaded ${dataset.marketplace} CSV dataset (${dataset.sourcePath}) currently has no valid review rows. Place your actual ${dataset.marketplace} CSV dataset in public${dataset.sourcePath} and try again.`,
    };
  }

  const qLower = trimmedQuery.toLowerCase();

  // Prefer exact Product ID or Product Name match; otherwise allow partial match on Product ID or Name
  let matched = dataset.reviews.filter(
    (r) =>
      r.productId.toLowerCase() === qLower ||
      r.productName.toLowerCase() === qLower
  );

  if (matched.length === 0) {
    matched = dataset.reviews.filter(
      (r) =>
        (r.productId && r.productId.toLowerCase().includes(qLower)) ||
        (r.productName && r.productName.toLowerCase().includes(qLower))
    );
  }

  if (matched.length === 0) {
    return {
      status: 'not_found',
      marketplace: dataset.marketplace,
      sourcePath: dataset.sourcePath,
      query: trimmedQuery,
      totalDatasetReviews: dataset.reviews.length,
      message: `Product "${trimmedQuery}" was not found in the preloaded ${dataset.marketplace} dataset (${dataset.reviews.length} reviews searched). Verify the product name or ID in ${dataset.sourcePath}.`,
    };
  }

  const { analyzedReviews, indicatorSummary, highFiveStarConcentration } =
    enrichSuspiciousSignals(matched);

  const totalReviews = analyzedReviews.length;
  const ratingSum = analyzedReviews.reduce((acc, r) => acc + r.rating, 0);
  const averageRating = Number((ratingSum / totalReviews).toFixed(2));

  const ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  const sentimentCounts = { positive: 0, negative: 0, neutral: 0 };
  const riskCounts = { low: 0, medium: 0, high: 0 };

  let csvSentimentCount = 0;
  let verifiedCount = 0;
  let unverifiedCount = 0;
  let unknownVerifiedCount = 0;

  analyzedReviews.forEach((r) => {
    const bucket = Math.min(5, Math.max(1, Math.round(r.rating)));
    ratingDistribution[bucket] += 1;

    if (r.sentiment === 'Positive') sentimentCounts.positive += 1;
    else if (r.sentiment === 'Negative') sentimentCounts.negative += 1;
    else sentimentCounts.neutral += 1;

    if (r.csvSentiment) csvSentimentCount += 1;

    if (r.riskLevel === 'High') riskCounts.high += 1;
    else if (r.riskLevel === 'Medium') riskCounts.medium += 1;
    else riskCounts.low += 1;

    if (r.verifiedPurchase === true) verifiedCount += 1;
    else if (r.verifiedPurchase === false) unverifiedCount += 1;
    else unknownVerifiedCount += 1;
  });

  const sentimentSource =
    csvSentimentCount === totalReviews
      ? 'csv'
      : csvSentimentCount > 0
      ? 'mixed'
      : 'calculated';

  const flaggedReviews = analyzedReviews.filter((r) => r.riskScore >= 30);
  const overallStatus =
    riskCounts.high > 0 || flaggedReviews.length / totalReviews >= 0.35
      ? 'High Alert'
      : flaggedReviews.length > 0 || highFiveStarConcentration
      ? 'Needs Review'
      : 'Trusted';

  const primaryProductName =
    analyzedReviews.find((r) => r.productName)?.productName || trimmedQuery;
  const primaryProductId =
    analyzedReviews.find((r) => r.productId)?.productId || '';

  return {
    status: 'success',
    id: `${key}-${Date.now()}`,
    query: trimmedQuery,
    productName: primaryProductName,
    productId: primaryProductId,
    category: category || 'General',
    marketplace: dataset.marketplace,
    sourcePath: dataset.sourcePath,
    analyzedAt: new Date().toISOString(),
    datasetMeta: {
      totalDatasetRows: dataset.totalRows,
      validDatasetReviews: dataset.reviews.length,
      invalidRowsSkipped: dataset.invalidRows,
      duplicateRowsSkipped: dataset.duplicateRows,
    },
    summary: {
      totalReviews,
      averageRating,
      ratingDistribution,
      sentimentCounts,
      sentimentSource,
      riskCounts,
      flaggedCount: flaggedReviews.length,
      overallStatus,
      highFiveStarConcentration,
      indicatorSummary,
      verifiedPurchase: {
        available: verifiedCount > 0 || unverifiedCount > 0,
        verifiedCount,
        unverifiedCount,
        unknownCount: unknownVerifiedCount,
      },
    },
    reviews: analyzedReviews,
  };
}

// Legacy compatibility helpers (unused for preloaded CSV datasets)
export const getReviews = () => getItems('revtrust_reviews', []);
export const saveReviews = (reviews) => saveItems('revtrust_reviews', reviews);
