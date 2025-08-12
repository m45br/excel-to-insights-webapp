import React, { useRef } from "react";
import { useTheme } from "../theme/ThemeProvider";
import LineIcon from "./icons/LineIcon";
import "./UploadCard.css";

const ACCEPTED_TYPES = [".xlsx", ".xls", ".csv"];

export default function UploadCard({ onFileUpload, loading }: {
  onFileUpload: (file: File | null) => void;
  loading: boolean;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const theme = useTheme();

  const handleDrop = (evt: React.DragEvent) => {
    evt.preventDefault();
    const file = evt.dataTransfer.files[0];
    if (file && ACCEPTED_TYPES.some(type => file.name.endsWith(type))) {
      onFileUpload(file);
    }
  };

  const handleFileChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const file = evt.target.files?.[0] || null;
    if (file) onFileUpload(file);
  };

  return (
    <div
      className={`upload-card ${theme.mode}`}
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
      tabIndex={0}
      aria-label="Upload Excel workbook"
      role="region"
    >
      <LineIcon name="upload" />
      <h1>Upload Excel (.xlsx/.xls/.csv)</h1>
      <button
        className="upload-btn"
        disabled={loading}
        onClick={() => fileInputRef.current?.click()}
      >
        {loading ? "Processing..." : "Choose File"}
      </button>
      <input
        ref={fileInputRef}
        type="file"
        style={{ display: "none" }}
        accept={ACCEPTED_TYPES.join(",")}
        onChange={handleFileChange}
        aria-label="Select file"
      />
      <p className="upload-note">Max 50MB. All parsing is done locally for privacy.</p>
    </div>
  );
}