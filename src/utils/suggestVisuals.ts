// Visualization rules engine: suggest best-fit charts based on schema
export function suggestVisuals(data, schema) {
  // This is a stub. Replace with robust logic.
  const visuals = [];
  const timeCols = schema.columns.filter(col => col.type === "date");
  const catCols = schema.columns.filter(col => col.type === "string");
  const numCols = schema.columns.filter(col => col.type === "number");

  if (timeCols.length && numCols.length) {
    visuals.push({ type: "line", x: timeCols[0].name, y: numCols[0].name });
  }
  if (catCols.length && numCols.length) {
    visuals.push({ type: "bar", x: catCols[0].name, y: numCols[0].name });
  }
  if (numCols.length >= 2) {
    visuals.push({ type: "scatter", x: numCols[0].name, y: numCols[1].name });
  }
  // Add more rules per spec...
  return visuals;
}