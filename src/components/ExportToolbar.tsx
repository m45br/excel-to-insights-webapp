import React from "react";
import { exportToPPTX, exportToPDF } from "../utils/export";
import "./ExportToolbar.css";

export default function ExportToolbar({ workbookName }) {
  const now = new Date();
  const filename = `${workbookName?.replace(/\.[^/.]+$/, "") || "Workbook"}-Insights-${now.toISOString().slice(0,16).replace(/[-T:]/g,"")}`;

  return (
    <div className="export-toolbar" role="toolbar">
      <button onClick={() => exportToPPTX(filename + ".pptx")}>Export PPT</button>
      <button onClick={() => exportToPDF(filename + ".pdf")}>Export PDF</button>
    </div>
  );
}