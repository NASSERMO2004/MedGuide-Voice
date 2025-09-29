import React, { useRef, useEffect } from "react";

export default function CameraView({ onCapture }) {
  const videoRef = useRef(null);

  useEffect(() => {
    async function initCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
      }
    }

    initCamera();
  }, []);

  const captureFrame = () => {
    const canvas = document.createElement("canvas");
    const video = videoRef.current;
    if (!video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (blob && onCapture) {
        onCapture(blob); // send blob to Analyzer
      }
    }, "image/jpeg");
  };

  return (
    <div className="p-4 border rounded-lg shadow">
      <video ref={videoRef} autoPlay playsInline className="w-full rounded" />
      <button
        onClick={captureFrame}
        className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Capture & Analyze
      </button>
    </div>
  );
}
