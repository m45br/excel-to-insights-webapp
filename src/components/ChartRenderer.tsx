import React from "react";
import Plot from "react-plotly.js"; // Or ECharts/Vega-Lite

export default function ChartRenderer({ config, data }) {
  // Map config to Plotly chart
  const chartProps = {}; // Build chart type, x/y, etc. from config
  // This is a placeholder; real implementation maps config to Plotly/ECharts spec
  return (
    <Plot
      data={[
        {
          x: data.map(d => d[config.x]),
          y: data.map(d => d[config.y]),
          type: config.type,
          mode: "markers+lines",
        },
      ]}
      layout={{
        title: `${config.type} of ${config.y} by ${config.x}`,
        autosize: true,
        legend: { orientation: "h" },
        paper_bgcolor: "transparent",
        plot_bgcolor: "transparent",
      }}
      useResizeHandler
      style={{ width: "100%", height: "300px" }}
      config={{ displayModeBar: false }}
    />
  );
}