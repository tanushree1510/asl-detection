// project/src/components/Camera.tsx
// Live camera + MediaPipe Hands + gesture detection (open palm = SPACE, fist = DELETE, nothing = NOTHING)
// Line numbers in comments for reference

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Hands, HAND_CONNECTIONS, Results } from "@mediapipe/hands"; // 1
import { Camera as MpCamera } from "@mediapipe/camera_utils"; // 2

interface CameraProps {
  onLivePrediction: (payload: {
    predictedClass: string;
    confidence: number;
    imageData: string;
    topPredictions?: Array<{ class: string; confidence: number }>;
  }) => void; // 7
  onClose: () => void;
}

export function Camera({ onLivePrediction, onClose }: CameraProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null); // 14
  const canvasRef = useRef<HTMLCanvasElement | null>(null); // 15
  const cameraRef = useRef<any>(null);
  const handsRef = useRef<Hands | null>(null);
  const [error, setError] = useState<string>(""); // 20

  // Stability / debounce settings
  const STABLE_FRAMES = 8; // gesture must remain same for 8 frames to register
  const [lastGesture, setLastGesture] = useState<string | null>(null);
  const stableCountRef = useRef<number>(0);

  useEffect(() => {
    startCamera();
    return () => {
      // cleanup
      if (cameraRef.current) {
        cameraRef.current.stop();
      }
      if (handsRef.current) {
        handsRef.current.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startCamera = async () => {
    try {
      if (!videoRef.current) return;
      // initialize MediaPipe Hands
      const hands = new Hands({
        locateFile: (file) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`, // loads from CDN
      });
      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6,
      });
      hands.onResults(onResults); // attach callback
      handsRef.current = hands;

      // set up webcam capture via MediaPipe camera utils
      const mpCamera = new MpCamera(videoRef.current, {
        onFrame: async () => {
          if (!videoRef.current) return;
          await hands.send({ image: videoRef.current });
        },
        width: 640,
        height: 480,
      });
      cameraRef.current = mpCamera;
      mpCamera.start();
    } catch (err) {
      console.error("Camera error:", err);
      setError("Failed to access camera. Please ensure camera permissions are granted.");
    }
  };

  // helper: draw small debugging overlay (optional)
  const drawResultsOnCanvas = (results: Results) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    // Optionally draw landmarks
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      const lm = results.multiHandLandmarks[0];
      ctx.fillStyle = "rgba(0,255,0,0.8)";
      for (let i = 0; i < lm.length; i++) {
        const x = lm[i].x * canvas.width;
        const y = lm[i].y * canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  };

  // Gesture detection from landmarks
  function detectGestureFromLandmarks(landmarks: Array<{ x: number; y: number; z: number }> | null) {
    if (!landmarks || landmarks.length === 0) return "NOTHING";

    // Mediapipe landmark indices:
    // 4 = thumb tip, 8 = index tip, 12 = middle tip, 16 = ring tip, 20 = pinky tip
    // 6 = index pip, 10 = middle pip, 14 = ring pip, 18 = pinky pip

    // We'll use Y-axis comparisons (in image coords, smaller y is higher on screen)
    // For TypeScript safety:
    const lm = landmarks as any[];

    const indexExtended = lm[8].y < lm[6].y;
    const middleExtended = lm[12].y < lm[10].y;
    const ringExtended = lm[16].y < lm[14].y;
    const pinkyExtended = lm[20].y < lm[18].y;
    const thumbExtended = lm[4].x < lm[3].x ? true : true; // thumb heuristics vary by orientation, keep permissive

    // Open palm: index, middle, ring, pinky all extended
    if (indexExtended && middleExtended && ringExtended && pinkyExtended) {
      return "SPACE"; // open palm => SPACE
    }

    // Fist: all tips below their pip (folded)
    const indexFolded = lm[8].y > lm[6].y;
    const middleFolded = lm[12].y > lm[10].y;
    const ringFolded = lm[16].y > lm[14].y;
    const pinkyFolded = lm[20].y > lm[18].y;
    if (indexFolded && middleFolded && ringFolded && pinkyFolded) {
      return "DELETE"; // fist => DELETE
    }

    // Otherwise treat it as a letter candidate (we will still call model)
    return "LETTER"; // a letter-like gesture
  }

  // Stability guard: only commit the gesture when stable for N frames
  async function handleStableGesture(detected: string, results: Results) {
    if (detected === lastGesture) {
      stableCountRef.current += 1;
    } else {
      stableCountRef.current = 1;
      setLastGesture(detected);
    }

    if (stableCountRef.current >= STABLE_FRAMES) {
      // reset count to avoid repeated commits
      stableCountRef.current = 0;

      // Get current canvas snapshot (imageData) to feed model (if letter)
      const canvas = canvasRef.current;
      if (!canvas) return;
      // draw current video to canvas (ensures fresh frame)
      const ctx = canvas.getContext("2d");
      if (!ctx || !videoRef.current) return;
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL("image/jpeg", 0.8);

      if (detected === "SPACE") {
        onLivePrediction({
          predictedClass: "SPACE",
          confidence: 0.95,
          imageData,
        });
      } else if (detected === "DELETE") {
        onLivePrediction({
          predictedClass: "DELETE",
          confidence: 0.95,
          imageData,
        });
      } else if (detected === "NOTHING") {
        onLivePrediction({
          predictedClass: "NOTHING",
          confidence: 1,
          imageData,
        });
      } else {
        // LETTER: call your existing predictASLSign for letter classification
        // Imported function isn't available here to keep this component decoupled.
        // We'll call window.predictASLSign if App exposes it, otherwise fallback to sending the image
        // Using the global function approach is simplest — App will call predictASLSign(imageData) and update UI.
        onLivePrediction({
          predictedClass: "LETTER_CANDIDATE",
          confidence: 0.6,
          imageData,
        });
      }
    }
  }

  // MediaPipe onResults callback
  const onResults = async (results: Results) => {
    drawResultsOnCanvas(results);

    const landmarks = results.multiHandLandmarks && results.multiHandLandmarks.length > 0
      ? results.multiHandLandmarks[0]
      : null;

    const detected = detectGestureFromLandmarks(landmarks as any);
    await handleStableGesture(detected, results);
  };

  // UI capture: still allow snapshot capture for compatibility (optional)
  const captureSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL("image/jpeg", 0.8);
    // send a snapshot as a fallback event
    onLivePrediction({
      predictedClass: "SNAPSHOT",
      confidence: 0.5,
      imageData,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Camera (Live)</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="relative bg-black">
          {error ? (
            <div className="p-8 text-center text-red-500">
              <p>{error}</p>
            </div>
          ) : (
            <div className="relative">
              <video ref={videoRef} style={{ display: "block", width: "100%" }} playsInline />
              <canvas
                ref={canvasRef}
                style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }}
              />
            </div>
          )}
        </div>

        <div className="p-4 flex justify-center gap-4">
          <button
            onClick={captureSnapshot}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Snapshot
          </button>
          <button onClick={onClose} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
