
import { useState } from "react";
import { Package, ShieldCheck, ExternalLink, CheckCircle } from "lucide-react";
import ProductForm from "../../components/forms/ProductForm";

const ProductAnalyzer = () => {
  const [savedProduct, setSavedProduct] = useState(null);

  const handleProductSubmit = (product) => {
    const url = product.productUrl.trim();

    try {
      const parsedUrl = new URL(url);

      const validMarketplace =
        (product.marketplace === "Amazon" &&
          /(^|\.)amazon\.(com|in|co\.uk|ca|de|fr|it|es|co\.jp)$/i.test(parsedUrl.hostname)) ||
        (product.marketplace === "Flipkart" &&
          /(^|\.)flipkart\.com$/i.test(parsedUrl.hostname));

      if (!validMarketplace || parsedUrl.protocol !== "https:") {
        alert("Please enter a valid HTTPS URL for the selected marketplace.");
        return;
      }
    } catch {
      alert("Please enter a valid product URL.");
      return;
    }

    const newProduct = {
      ...product,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };

    const existingProducts = JSON.parse(
      localStorage.getItem("revtrust_products") || "[]"
    );

    localStorage.setItem(
      "revtrust_products",
      JSON.stringify([...existingProducts, newProduct])
    );

    setSavedProduct(newProduct);
  };

  return (
    <div className="space-y-7">

      <div>
        <p className="text-sm text-[#5B2C9F] font-semibold">
          PRODUCT MANAGEMENT
        </p>

        <h1 className="text-3xl font-bold text-[#32145F] mt-2">
          Product Analyzer
        </h1>

        <p className="text-[#6F6485] mt-2">
          Add marketplace products to organize and monitor their review datasets.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2">
          <ProductForm onSubmit={handleProductSubmit} />
        </div>

        <div className="space-y-5">

          <div className="bg-gradient-to-br from-[#32145F] to-[#7950B8] p-6 rounded-2xl text-white">
            <ShieldCheck size={30} />

            <h2 className="font-bold text-xl mt-4">
              Smart Review Monitoring
            </h2>

            <p className="text-sm text-purple-100 mt-3 leading-relaxed">
              Organize products and connect them with imported CSV
              review datasets for analysis.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-[#32145F]">
              Supported Marketplaces
            </h3>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 bg-[#F6F4FF] p-3 rounded-xl">
                <Package className="text-[#5B2C9F]" />
                <span className="font-medium text-sm">Amazon</span>
              </div>

              <div className="flex items-center gap-3 bg-[#F0F5FF] p-3 rounded-xl">
                <Package className="text-blue-600" />
                <span className="font-medium text-sm">Flipkart</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {savedProduct && (
        <div className="bg-[#DDF5EE] border border-green-200 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-green-700 font-bold">
            <CheckCircle size={20} />
            Product saved successfully!
          </div>

          <div className="mt-3 space-y-2 text-sm text-[#20133D]">
            <p><strong>Name:</strong> {savedProduct.name}</p>
            <p><strong>Marketplace:</strong> {savedProduct.marketplace}</p>
            <p><strong>Category:</strong> {savedProduct.category || "Not specified"}</p>
            <a
              href={savedProduct.productUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#5B2C9F] underline inline-flex items-center gap-1"
            >
              View product URL <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      <div className="bg-[#EDE5FF] rounded-2xl p-5">
        <p className="text-sm text-[#32145F]">
          <strong>Note:</strong> Adding a product URL only saves its
          information. RevTrust does not automatically fetch live
          Amazon or Flipkart reviews. Upload a CSV dataset to analyse reviews.
        </p>
      </div>

    </div>
  );
};

export default ProductAnalyzer;
