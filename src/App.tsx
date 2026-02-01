import { useState, useEffect } from 'react';
import { Upload, Camera as CameraIcon, BookOpen, Loader2, Hand } from 'lucide-react';
import { Camera } from './components/Camera';
import { PredictionCard } from './components/PredictionCard';
import { Statistics } from './components/Statistics';
import { ASLReference } from './components/ASLReference';
import { predictASLSign, preprocessImage } from './lib/aslModel';
import { getSessionId } from './lib/sessionManager';

interface Prediction {
  predicted_class: string;
  confidence: number;
  created_at: string;
}

function App() {
  const [showCamera, setShowCamera] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentPrediction, setCurrentPrediction] = useState<{
    predictedClass: string;
    confidence: number;
    imageData: string;
    topPredictions: Array<{ class: string; confidence: number }>;
  } | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [sessionId] = useState(getSessionId());

  // Assembled text from live predictions (SPACE/DELETE/letters)
  const [assembledText, setAssembledText] = useState<string>('');

  useEffect(() => {
    const stored = localStorage.getItem('asl_predictions');
    if (stored) {
      try {
        setPredictions(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load predictions', e);
      }
    }
  }, []);

  const savePrediction = (pred: Prediction) => {
    const updated = [pred, ...predictions];
    setPredictions(updated);
    localStorage.setItem('asl_predictions', JSON.stringify(updated.slice(0, 100)));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      const imageData = await preprocessImage(file);
      const result = await predictASLSign(imageData);

      setCurrentPrediction({
        predictedClass: result.predictedClass,
        confidence: result.confidence,
        imageData,
        topPredictions: result.allPredictions
      });

      savePrediction({
        predicted_class: result.predictedClass,
        confidence: result.confidence,
        created_at: new Date().toISOString()
      });

      // Update assembled text if model returns SPACE/DELETE/NOTHING or a letter
      setAssembledText((t) => {
        if (result.predictedClass === 'SPACE') return t + ' ';
        if (result.predictedClass === 'DELETE') return t.slice(0, -1);
        if (result.predictedClass === 'NOTHING') return t;
        return t + result.predictedClass;
      });
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
      e.target.value = '';
    }
  };

  // (Keep existing capture flow for old Camera snapshot mode)
  const handleCameraCapture = async (imageData: string) => {
    setShowCamera(false);
    setIsProcessing(true);

    try {
      const result = await predictASLSign(imageData);

      setCurrentPrediction({
        predictedClass: result.predictedClass,
        confidence: result.confidence,
        imageData,
        topPredictions: result.allPredictions
      });

      savePrediction({
        predicted_class: result.predictedClass,
        confidence: result.confidence,
        created_at: new Date().toISOString()
      });

      // Update assembled text from snapshot too
      setAssembledText((t) => {
        if (result.predictedClass === 'SPACE') return t + ' ';
        if (result.predictedClass === 'DELETE') return t.slice(0, -1);
        if (result.predictedClass === 'NOTHING') return t;
        return t + result.predictedClass;
      });
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // LIVE prediction handler (used by the live Camera component)
  async function handleLivePrediction(payload: {
    predictedClass: string;
    confidence: number;
    imageData: string;
    topPredictions?: Array<{ class: string; confidence: number }>;
  }) {
    const { predictedClass, confidence, imageData } = payload;

    // If Camera emitted SPACE/DELETE/NOTHING directly, handle it immediately
    if (predictedClass === "SPACE" || predictedClass === "DELETE" || predictedClass === "NOTHING") {
      setCurrentPrediction({
        predictedClass,
        confidence,
        imageData,
        topPredictions: payload.topPredictions || [],
      });

      setAssembledText((t) => {
        if (predictedClass === "SPACE") return t + " ";
        if (predictedClass === "DELETE") return t.slice(0, -1);
        return t;
      });

      // Save to history/log
      savePrediction({
        predicted_class: predictedClass,
        confidence,
        created_at: new Date().toISOString()
      });

      return;
    }

    // For LETTER_CANDIDATE or SNAPSHOT — call your predictor
    if (predictedClass === "LETTER_CANDIDATE" || predictedClass === "SNAPSHOT") {
      try {
        setIsProcessing(true);
        const res = await predictASLSign(imageData);
        const finalClass = res.predictedClass;
        const conf = res.confidence;

        setCurrentPrediction({
          predictedClass: finalClass,
          confidence: conf,
          imageData,
          topPredictions: res.allPredictions || [],
        });

        // Update assembled text
        setAssembledText((t) => {
          if (finalClass === "SPACE") return t + " ";
          if (finalClass === "DELETE") return t.slice(0, -1);
          if (finalClass === "NOTHING") return t;
          return t + finalClass;
        });

        // Save the prediction to history
        savePrediction({
          predicted_class: finalClass,
          confidence: conf,
          created_at: new Date().toISOString()
        });
      } catch (err) {
        console.error("prediction error", err);
      } finally {
        setIsProcessing(false);
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Hand className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              ASL Detection System
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Advanced American Sign Language recognition powered by machine learning.
            Detect all 29 ASL signs including A-Z and special commands.
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
              Session ID: {sessionId.slice(-8)}
            </span>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload or Capture</h2>

            <div className="space-y-4">
              <label className="block">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={isProcessing}
                  className="hidden"
                  id="file-upload"
                />
                <div
                  className={`flex items-center justify-center gap-3 px-6 py-4 border-2 border-dashed rounded-lg cursor-pointer transition ${
                    isProcessing
                      ? 'border-gray-300 bg-gray-50 cursor-not-allowed'
                      : 'border-blue-300 hover:border-blue-500 hover:bg-blue-50'
                  }`}
                  onClick={() => !isProcessing && document.getElementById('file-upload')?.click()}
                >
                  <Upload className="w-6 h-6 text-blue-600" />
                  <span className="text-lg font-medium text-gray-700">
                    Upload Image
                  </span>
                </div>
              </label>

              <button
                onClick={() => setShowCamera(true)}
                disabled={isProcessing}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-medium text-lg"
              >
                <CameraIcon className="w-6 h-6" />
                Use Camera
              </button>

              <button
                onClick={() => setShowReference(true)}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-lg"
              >
                <BookOpen className="w-6 h-6" />
                View ASL Reference
              </button>
            </div>

            {isProcessing && (
              <div className="mt-6 flex items-center justify-center gap-3 text-blue-600">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="font-medium">Processing image...</span>
              </div>
            )}

            {/* Show the assembled live text */}
            <div className="mt-6">
              <label className="block text-sm text-gray-500 mb-2">Live Assembled Text</label>
              <div className="min-h-[56px] bg-gray-50 border border-gray-200 rounded p-3 text-gray-800">
                {assembledText || <span className="text-gray-400">(no text yet)</span>}
              </div>
            </div>
          </div>

          {currentPrediction && (
            <PredictionCard
              predictedClass={currentPrediction.predictedClass}
              confidence={currentPrediction.confidence}
              imageData={currentPrediction.imageData}
              topPredictions={currentPrediction.topPredictions}
            />
          )}
        </div>

        {predictions.length > 0 && (
          <Statistics predictions={predictions} />
        )}

        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p className="mb-2">
            Detects 29 ASL signs: A-Z letters + SPACE, DELETE, and NOTHING
          </p>
          <p>
            Session predictions are stored locally and tracked for analytics
          </p>
        </footer>
      </div>

      {showCamera && (
        <Camera
          // live camera uses onLivePrediction instead of onCapture
          onLivePrediction={handleLivePrediction}
          onClose={() => setShowCamera(false)}
        />
      )}

      {showReference && (
        <ASLReference onClose={() => setShowReference(false)} />
      )}
    </div>
  );
}

export default App;
