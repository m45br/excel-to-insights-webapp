import React from "react";
import ChartRenderer from "./ChartRenderer";
import "./VisualSuggestion.css";

export default function VisualSuggestion({ config, data }) {
  // config: { type, x, y, ... }
  return (
    <div className="visual-suggestion">
      <h3>{config.type} chart</h3>
      <ChartRenderer config={config} data={data} />
      <div className="visual-actions">
        <button aria-label="Copy image">Copy image</button>
        {/* Add export, filter, edit buttons */}
      </div>
    </div>
  );
}