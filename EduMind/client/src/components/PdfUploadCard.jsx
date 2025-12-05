import { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:8000";

export default function PdfUploadCard() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setStatus("Uploading and indexing…");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await axios.post(`${API_BASE}/upload_pdf`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus(
        `Indexed ${res.data.chunks_added} chunks from ${res.data.pages} pages ✅`
      );
    } catch (err) {
      console.error(err);
      setStatus("Failed to upload / parse PDF ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/70 border border-white/10 rounded-2xl p-4 flex flex-col gap-3">
      <h2 className="text-sm font-semibold text-white">
        Upload notes (PDF) 📄
      </h2>
      <p className="text-xs text-slate-400">
        These will be used as context when you ask doubts or generate quizzes.
      </p>

      <label className="flex flex-col items-center justify-center border border-dashed border-slate-600 rounded-xl p-4 cursor-pointer hover:border-indigo-400 hover:bg-slate-900/60 transition-colors text-xs text-slate-300">
        <input
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <span className="mb-1">
          {file ? file.name : "Click to choose a PDF"}
        </span>
        <span className="text-[11px] text-slate-500">
          Max ~20–30 pages recommended
        </span>
      </label>

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-1 w-full py-2 rounded-xl text-xs font-medium bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 disabled:text-slate-400 transition-colors"
      >
        {loading ? "Processing…" : "Upload & index"}
      </button>

      {status && (
        <div className="mt-1 text-[11px] text-slate-300 bg-slate-800/70 rounded-lg px-2 py-1">
          {status}
        </div>
      )}
    </div>
  );
}
