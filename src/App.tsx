import React, { useState } from "react";
import { ThemeProvider } from "./theme/ThemeProvider";
import UploadCard from "./components/UploadCard";
import DataProfile from "./components/DataProfile";
import Dashboard from "./components/Dashboard";
import ExportToolbar from "./components/ExportToolbar";
import PrivacyNote from "./components/PrivacyNote";
import ErrorMessage from "./components/ErrorMessage";
import useWorkbook from "./hooks/useWorkbook";
import "./theme/global.css";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { workbook, profile, sheetNames, selectSheet, selectedSheet, loading } = useWorkbook(file, setError);

  return (
    <ThemeProvider>
      <main className="app-root">
        <UploadCard onFileUpload={setFile} loading={loading} />
        <PrivacyNote />
        {error && <ErrorMessage message={error} />}
        {profile && (
          <DataProfile
            profile={profile}
            sheetNames={sheetNames}
            selectedSheet={selectedSheet}
            onSelectSheet={selectSheet}
          />
        )}
        {workbook && profile && (
          <>
            <ExportToolbar workbookName={file?.name} />
            <Dashboard data={profile.data} schema={profile.schema} />
          </>
        )}
      </main>
    </ThemeProvider>
  );
}

export default App;