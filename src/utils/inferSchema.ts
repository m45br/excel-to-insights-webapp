// Utility to infer schema from array of objects (rows)
export default function inferSchema(rows: any[]): {
  columns: Array<{ name: string; type: string; missing: number; minmax?: [any, any] }>;
  missing: Record<string, number>;
  minmax: Record<string, [any, any]>;
} {
  const columns = Object.keys(rows[0] || {});
  const schema = { columns: [], missing: {}, minmax: {} };
  for (const col of columns) {
    let missing = 0, min = null, max = null, type = "string";
    for (const row of rows) {
      let val = row[col];
      if (val == null || val === "") missing++;
      if (typeof val === "number") {
        type = "number";
        if (min == null || val < min) min = val;
        if (max == null || val > max) max = val;
      } else if (typeof val === "boolean") {
        type = "boolean";
      } else if (Date.parse(val)) {
        type = "date";
      }
    }
    schema.columns.push({ name: col, type, missing, minmax: min != null ? [min, max] : undefined });
    schema.missing[col] = missing;
    if (min != null) schema.minmax[col] = [min, max];
  }
  return schema;
}