
import { useState } from "react";
import Papa from "papaparse";
import {
  Upload,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  Trash2,
  Download
} from "lucide-react";

const CSVUpload = () => {
  const [file, setFile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [validReviews, setValidReviews] = useState([]);
  const [invalidCount, setInvalidCount] = useState(0);
  const [error, setError] = useState("");
  const [imported, setImported] = useState(false);

  const handleFileUpload = (selectedFile) => {
    if (!selectedFile) return;

    setError("");
    setImported(false);
    setReviews([]);
    setValidReviews([]);
    setInvalidCount(0);

    if (!selectedFile.name.toLowerCase().endsWith(".csv")) {
      setError("Please select a CSV file.");
      return;
    }

    setFile(selectedFile);

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,

      complete: (result) => {
        const data = result.data;

        if (!data.length) {
          setError("The uploaded CSV file is empty.");
          return;
        }

        const normalizedData = data.map((row) => {
          const normalizedRow = {};

          Object.keys(row).forEach((key) => {
            normalizedRow[key.trim().toLowerCase()] = row[key];
          });

          return normalizedRow;
        });

        const valid = normalizedData.filter((row) => {
          const reviewText =
            row.reviewtext || row.review || row["review text"];

          const rating = Number(row.rating);

          return (
            reviewText &&
            reviewText.trim().length > 0 &&
            Number.isFinite(rating) &&
            rating >= 1 &&
            rating <= 5
          );
        });

        setReviews(normalizedData);
        setValidReviews(valid);
        setInvalidCount(normalizedData.length - valid.length);
      },

      error: () => {
        setError("Unable to read this CSV file.");
      }
    });
  };

  const handleImport = () => {
    if (!validReviews.length) {
      setError("No valid reviews available to import.");
      return;
    }

    const existingReviews = JSON.parse(
      localStorage.getItem("revtrust_reviews") || "[]"
    );

    const newReviews = validReviews.map((review, index) => ({
      ...review,
      id: `${Date.now()}-${index}`,
      sourceFile: file.name,
      importedAt: new Date().toISOString()
    }));

    localStorage.setItem(
      "revtrust_reviews",
      JSON.stringify([...existingReviews, ...newReviews])
    );

    setImported(true);
    setError("");
  };

  const handleRemove = () => {
    setFile(null);
    setReviews([]);
    setValidReviews([]);
    setInvalidCount(0);
    setImported(false);
    setError("");
  };

  const downloadTemplate = () => {
    const csvContent =
      "productName,reviewer,rating,reviewText,date\n" +
      'Wireless Headphones,Arun,5,"Excellent sound quality",2026-12-14\n' +
      'Smart Watch,John,2,"Battery life is poor",2026-12-14\n';

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "revtrust_sample_reviews.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div>
        <p className="text-sm font-semibold text-[#5B2C9F]">
          REVIEW DATA MANAGEMENT
        </p>

        <h1 className="text-3xl font-bold text-[#32145F] mt-2">
          CSV Upload
        </h1>

        <p className="text-[#6F6485] mt-2">
          Import and validate customer review datasets for analysis.
        </p>
      </div>

      {/* Upload section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">

        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-lg font-bold text-[#32145F]">
              Upload Review Dataset
            </h2>

            <p className="text-sm text-[#958BA8] mt-1">
              Select your product review CSV file.
            </p>
          </div>

          <FileSpreadsheet className="text-[#5B2C9F]" size={26} />
        </div>

        <label className="border-2 border-dashed border-[#A78BFA] bg-[#F6F4FF] hover:bg-[#EDE5FF] rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer transition">

          <div className="bg-[#EDE5FF] p-4 rounded-full">
            <Upload size={30} className="text-[#5B2C9F]" />
          </div>

          <h3 className="font-semibold text-[#32145F] mt-4">
            Drag and drop your CSV file
          </h3>

          <p className="text-sm text-[#958BA8] mt-2">
            Or click here to browse files
          </p>

          <span className="text-xs text-[#958BA8] mt-3">
            CSV files only
          </span>

          <input
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files[0])}
          />
        </label>

        <div className="flex justify-between items-center mt-5 flex-wrap gap-3">

          <p className="text-xs text-[#958BA8]">
            Required columns: reviewText and rating
          </p>

          <button
            onClick={downloadTemplate}
            className="flex items-center gap-2 text-sm font-semibold text-[#5B2C9F]"
          >
            <Download size={16} />
            Download Sample CSV
          </button>

        </div>
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl flex gap-2">
          <AlertCircle size={19} />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* File information */}
      {file && (
        <div className="bg-white p-5 rounded-2xl shadow-sm">

          <div className="flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-[#EDE5FF] p-3 rounded-xl">
                <FileSpreadsheet className="text-[#5B2C9F]" />
              </div>

              <div>
                <h3 className="font-semibold text-[#32145F]">
                  {file.name}
                </h3>

                <p className="text-xs text-[#958BA8]">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>

            <button
              onClick={handleRemove}
              className="text-red-500 flex items-center gap-2 text-sm"
            >
              <Trash2 size={17} />
              Remove
            </button>
          </div>

          {reviews.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">

              <div className="bg-[#F0EAFE] p-4 rounded-xl">
                <p className="text-xs text-[#6F6485]">Total Rows</p>
                <h3 className="text-2xl font-bold text-[#32145F] mt-1">
                  {reviews.length}
                </h3>
              </div>

              <div className="bg-[#DDF5EE] p-4 rounded-xl">
                <p className="text-xs text-green-700">Valid Reviews</p>
                <h3 className="text-2xl font-bold text-green-700 mt-1">
                  {validReviews.length}
                </h3>
              </div>

              <div className="bg-[#FFE2E4] p-4 rounded-xl">
                <p className="text-xs text-red-600">Invalid Rows</p>
                <h3 className="text-2xl font-bold text-red-600 mt-1">
                  {invalidCount}
                </h3>
              </div>

            </div>
          )}
        </div>
      )}

      {/* Preview table */}
      {validReviews.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-lg font-bold text-[#32145F]">
                CSV Data Preview
              </h2>

              <p className="text-sm text-[#958BA8] mt-1">
                Showing the first five valid reviews.
              </p>
            </div>

            <CheckCircle className="text-green-600" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-[#F6F4FF] text-[#32145F]">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">Reviewer</th>
                  <th className="p-3">Rating</th>
                  <th className="p-3">Review</th>
                </tr>
              </thead>

              <tbody>
                {validReviews.slice(0, 5).map((review, index) => (
                  <tr key={index} className="border-b border-purple-50">
                    <td className="p-3">
                      {review.productname || "-"}
                    </td>

                    <td className="p-3">
                      {review.reviewer || "-"}
                    </td>

                    <td className="p-3">
                      ⭐ {review.rating}
                    </td>

                    <td className="p-3 min-w-52">
                      {review.reviewtext || review.review || review["review text"]}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          <button
            onClick={handleImport}
            disabled={imported}
            className="mt-6 w-full md:w-auto bg-[#5B2C9F] hover:bg-[#32145F] disabled:bg-green-600 text-white px-7 py-3 rounded-xl font-semibold transition"
          >
            {imported ? "Imported Successfully" : "Import Reviews"}
          </button>

          {imported && (
            <p className="text-sm text-green-600 mt-3 flex items-center gap-2">
              <CheckCircle size={17} />
              {validReviews.length} reviews saved in LocalStorage.
            </p>
          )}

        </div>
      )}

    </div>
  );
};

export default CSVUpload;
