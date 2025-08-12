import React, { useEffect, useState } from "react";
import VisualSuggestion from "./VisualSuggestion";
import { suggestVisuals } from "../utils/suggestVisuals";
import "./Dashboard.css";

export default function Dashboard({ data, schema }) {
  // Suggest visuals based on schema & rules
  const [visuals, setVisuals] = useState<any[]>([]);

  useEffect(() => {
    setVisuals(suggestVisuals(data, schema));
  }, [data, schema]);

  return (
    <section className="dashboard">
      <h2>Your Insights</h2>
      <div className="visual-grid">
        {visuals.map((v, i) => (
          <VisualSuggestion key={i} config={v} data={data} />
        ))}
      </div>
    </section>
  );
}