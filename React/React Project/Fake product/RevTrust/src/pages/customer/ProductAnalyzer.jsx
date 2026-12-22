import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Package,
  ShieldCheck,
  AlertCircle,
  Database,
  ArrowRight,
  Info,
} from 'lucide-react';
import ProductForm from '../../components/forms/ProductForm';
import Loader from '../../components/ui/Loader';
import { analyzeProductFromDataset } from '../../services/reviewService';
import { useReview } from '../../context/ReviewContext';

const ProductAnalyzer = () => {
  const navigate = useNavigate();
  const { currentAnalysis, recordAnalysis } = useReview() || {};
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState(null);

  const handleAnalyzeSubmit = async ({ marketplace, query, category }) => {
    setIsLoading(true);
    setErrorState(null);

    try {
      const result = await analyzeProductFromDataset({
        marketplace,
        query,
        category,
      });

      if (result.status !== 'success') {
        setErrorState({
          type: result.status,
          message: result.message,
          sourcePath: result.sourcePath,
        });
        return;
      }

      recordAnalysis?.(result);
      navigate('/customer/review-intelligence', {
        state: {
          fromAnalyzer: true,
          analysisId: result.id,
        },
      });
    } catch (err) {
      setErrorState({
        type: 'error',
        message: err?.message || 'Unable to read the preloaded CSV dataset.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm text-[#46558B] font-semibold">
          PRELOADED DATASET ANALYSIS
        </p>

        <h1 className="text-3xl font-bold text-[#252D48] mt-2">
          Product Analyzer
        </h1>

        <p className="text-[#69748F] mt-2">
          Search products inside the preloaded Amazon and Flipkart review CSV datasets and evaluate review signals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <ProductForm onSubmit={handleAnalyzeSubmit} isLoading={isLoading} />

          {isLoading && (
            <div className="bg-white rounded-2xl border border-[#E1E6F1] p-6 text-center">
              <Loader />
              <p className="text-sm font-semibold text-[#252D48]">
                Reading preloaded CSV dataset and filtering matching product reviews...
              </p>
            </div>
          )}

          {errorState && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-5 rounded-2xl flex items-start gap-3">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold">
                  {errorState.type === 'empty_dataset'
                    ? 'Preloaded Dataset Is Empty'
                    : errorState.type === 'not_found'
                    ? 'Product Not Found in Dataset'
                    : 'Analysis Error'}
                </p>
                <p>{errorState.message}</p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="bg-gradient-to-br from-[#252D48] to-[#7185C1] p-6 rounded-2xl text-white">
            <ShieldCheck size={30} />

            <h2 className="font-bold text-xl mt-4">
              Automated CSV Inspection
            </h2>

            <p className="text-sm text-purple-100 mt-3 leading-relaxed">
              Clicking Analyze Review reads the preloaded marketplace CSV dataset, evaluates product status in Review Intelligence, and prepares guided insights in AI Review Assistant.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E1E6F1]">
            <h3 className="font-bold text-[#252D48]">
              Preloaded Datasets
            </h3>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between gap-3 bg-[#F5F6FA] p-3 rounded-xl">
                <div className="flex items-center gap-3">
                  <Package className="text-[#46558B]" size={18} />
                  <span className="font-medium text-sm text-[#202744]">Amazon</span>
                </div>
                <span className="text-[11px] font-mono text-[#69748F]">
                  /datasets/amazon_reviews.csv
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 bg-[#F0F5FF] p-3 rounded-xl">
                <div className="flex items-center gap-3">
                  <Database className="text-[#46558B]" size={18} />
                  <span className="font-medium text-sm text-[#202744]">Flipkart</span>
                </div>
                <span className="text-[11px] font-mono text-[#69748F]">
                  /datasets/flipkart_reviews.csv
                </span>
              </div>
            </div>
          </div>

          {currentAnalysis && (
            <div className="bg-[#DDF5EE] border border-emerald-200 rounded-2xl p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wide text-[#159B73]">
                Last Analyzed Product
              </p>
              <p className="font-bold text-[#202744] text-base">
                {currentAnalysis.productName}
              </p>
              <p className="text-xs text-[#344263]">
                {currentAnalysis.marketplace} · {currentAnalysis.summary.totalReviews} reviews · Avg {currentAnalysis.summary.averageRating}/5
              </p>
              <button
                type="button"
                onClick={() => navigate('/customer/review-intelligence')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#159B73] hover:underline"
              >
                View Review Intelligence <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#E9ECF8] rounded-2xl p-5 flex items-start gap-3">
        <Info size={18} className="text-[#46558B] shrink-0 mt-0.5" />
        <p className="text-sm text-[#252D48]">
          <strong>Dataset Scope:</strong> Results are generated strictly from the preloaded Amazon and Flipkart CSV files inside{' '}
          <code className="text-xs bg-white/70 px-1.5 py-0.5 rounded">public/datasets/</code>. RevTrust does not retrieve live marketplace reviews from external URLs.
        </p>
      </div>
    </div>
  );
};

export default ProductAnalyzer;
