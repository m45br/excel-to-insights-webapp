import React from "react";
import "./DataProfile.css";

export default function DataProfile({ profile, sheetNames, selectedSheet, onSelectSheet }) {
  return (
    <section className="data-profile">
      <h2>Data Profile</h2>
      {sheetNames.length > 1 && (
        <div className="sheet-picker">
          <label htmlFor="sheet-select">Sheet:</label>
          <select
            id="sheet-select"
            value={selectedSheet}
            onChange={e => onSelectSheet(e.target.value)}
          >
            {sheetNames.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      )}
      <div className="profile-summary">
        <div>Rows: <strong>{profile.rowCount}</strong></div>
        {profile.columns && (
          <div>
            Columns: <strong>{profile.schema.columns.length}</strong>
          </div>
        )}
        <div>
          Missing values:
          <ul>
            {Object.entries(profile.missing).map(([col, miss]) => (
              <li key={col}>{col}: {miss}</li>
            ))}
          </ul>
        </div>
        <div>
          Sample rows:
          <pre>{JSON.stringify(profile.sample, null, 2)}</pre>
        </div>
      </div>
    </section>
  );
}