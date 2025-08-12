import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import inferSchema from "../utils/inferSchema";

// Custom hook for parsing Excel/csv files and profiling data
export default function useWorkbook(file: File | null, setError: (err: string|null) => void) {
  const [workbook, setWorkbook] = useState<XLSX.WorkBook | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [sheetNames, setSheetNames] = useState<string[]>([]);
  const [selectedSheet, setSelectedSheet] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!file) {
      setWorkbook(null);
      setProfile(null);
      setSheetNames([]);
      setSelectedSheet(null);
      return;
    }
    setLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const wb = XLSX.read(data, { type: "array" });
        setWorkbook(wb);
        setSheetNames(wb.SheetNames);
        setSelectedSheet(wb.SheetNames[0]);
      } catch (err) {
        setError("Could not parse file. Please check format or try a smaller file.");
      } finally {
        setLoading(false);
      }
    };
    reader.onerror = () => {
      setError("File read error.");
      setLoading(false);
    };
    reader.readAsArrayBuffer(file);
  }, [file, setError]);

  useEffect(() => {
    if (workbook && selectedSheet) {
      try {
        const ws = workbook.Sheets[selectedSheet];
        const jsonData = XLSX.utils.sheet_to_json(ws, { defval: null });
        const schema = inferSchema(jsonData);
        setProfile({
          sheet: selectedSheet,
          schema,
          data: jsonData,
          rowCount: jsonData.length,
          sample: jsonData.slice(0, 5),
          missing: schema.missing,
          minmax: schema.minmax,
        });
      } catch (err) {
        setError("Failed to process sheet data.");
      }
    }
  }, [workbook, selectedSheet, setError]);

  return {
    workbook,
    profile,
    sheetNames,
    selectedSheet,
    selectSheet: setSelectedSheet,
    loading,
  };
}