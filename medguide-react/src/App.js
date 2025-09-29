import React, { useState } from "react";
import Analyzer from "./components/Analyzer";
import MedicationManager from "./components/MedicationManager";

function App() {
  const [activeTab, setActiveTab] = useState("analyzer");

  return (
    <main className="max-w-lg rounded-xl overflow-hidden mx-auto p-4">
      <div className="flex border-b border-gray-300">
        <button
          onClick={() => setActiveTab("analyzer")}
          className={`px-5 py-2 ${activeTab === "analyzer" ? "border-b-2 border-blue-600 font-bold" : ""}`}
        >
          Analyzer
        </button>
        <button
          onClick={() => setActiveTab("medications")}
          className={`px-5 py-2 ${activeTab === "medications" ? "border-b-2 border-blue-600 font-bold" : ""}`}
        >
          Medications
        </button>
      </div>

      <div className="mt-5">
        {activeTab === "analyzer" && <Analyzer />}
        {activeTab === "medications" && <MedicationManager />}
      </div>
    </main>
  );
}

export default App;
