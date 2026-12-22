
import { useState } from "react";
import { Upload, FileSpreadsheet, X } from "lucide-react";

const CSVUploader = ({ onFileSelect }) => {
  const [file, setFile] = useState(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith(".csv")) {
      alert("Please upload a CSV file");
      return;
    }

    setFile(selectedFile);
    onFileSelect?.(selectedFile);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-xl font-bold text-[#252D48]">
        Upload Review Dataset
      </h2>

      <p className="text-sm text-[#69748F] mt-1 mb-5">
        Import product reviews using a CSV file.
      </p>

      <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#A78BFA] bg-[#F5F6FA] rounded-2xl p-10 cursor-pointer hover:bg-[#E9ECF8] transition">
        <Upload size={35} className="text-[#46558B] mb-3" />

        <p className="font-semibold text-[#252D48]">
          Click to upload CSV
        </p>

        <p className="text-xs text-[#78829A] mt-2">
          Select your review dataset (.csv)
        </p>

        <input
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </label>

      {file && (
        <div className="flex items-center justify-between bg-[#E9ECF8] p-4 rounded-xl mt-4">
          <div className="flex items-center gap-3">
            <FileSpreadsheet className="text-[#46558B]" />

            <div>
              <p className="text-sm font-semibold">{file.name}</p>
              <p className="text-xs text-[#69748F]">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFile(null)}
            className="text-red-500"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default CSVUploader;
