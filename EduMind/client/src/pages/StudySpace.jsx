import { useState } from "react";
import ChatPanel from "../components/ChatPanel.jsx";
import PdfUploadCard from "../components/PdfUploadCard.jsx";

export default function StudySpace() {
  return (
    <div className="min-h-screen flex flex-col px-4 md:px-10 py-4">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-white">Study Space</h1>
        <span className="text-xs text-slate-400">
          Backend: <span className="text-emerald-400">Online</span> (localhost:8000)
        </span>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)] gap-4 flex-1">
        <ChatPanel />
        <PdfUploadCard />
      </div>
    </div>
  );
}
