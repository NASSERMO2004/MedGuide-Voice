import React, { useState } from "react";
import CameraView from "./CameraView";

function Analyzer() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeImage = async (imageBlob) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", imageBlob);

      const response = await fetch(process.env.REACT_APP_API_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();
      setResult(data.message || "No result");
    } catch (err) {
      console.error("Error analyzing image:", err);
      setResult("Error analyzing image");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Analyzer</h2>
      <CameraView onCapture={analyzeImage} />
      {loading ? (
        <p className="mt-3 text-blue-600">Analyzing...</p>
      ) : (
        result && <p className="mt-3">{result}</p>
      )}
    </div>
  );
}

export default Analyzer;
