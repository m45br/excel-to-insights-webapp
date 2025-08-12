import React from "react";
export default function PrivacyNote() {
  return (
    <div className="privacy-note" aria-live="polite">
      <small>
        <span role="img" aria-label="privacy">🔒</span>
        Your data is processed locally in your browser for privacy. No files are uploaded to our servers.
      </small>
    </div>
  );
}