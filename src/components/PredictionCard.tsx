import { CheckCircle } from 'lucide-react';

interface PredictionCardProps {
  predictedClass: string;
  confidence: number;
  imageData: string;
  topPredictions: Array<{ class: string; confidence: number }>;
}

export function PredictionCard({ predictedClass, confidence, imageData, topPredictions }: PredictionCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <div className="flex items-start gap-4">
        <img
          src={imageData}
          alt="Captured sign"
          className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <h3 className="text-xl font-bold text-gray-900">Prediction Result</h3>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
            <p className="text-sm text-gray-600 mb-1">Detected Sign</p>
            <p className="text-3xl font-bold text-blue-600">{predictedClass}</p>
            <p className="text-sm text-gray-600 mt-2">
              Confidence: <span className="font-semibold">{(confidence * 100).toFixed(1)}%</span>
            </p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Top 5 Predictions</h4>
        <div className="space-y-2">
          {topPredictions.map((pred, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-600 w-20">{pred.class}</span>
              <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                <div
                  className={`h-full flex items-center justify-end pr-2 text-xs font-medium text-white ${
                    idx === 0 ? 'bg-blue-600' : 'bg-gray-400'
                  }`}
                  style={{ width: `${pred.confidence * 100}%` }}
                >
                  {pred.confidence > 0.15 && `${(pred.confidence * 100).toFixed(1)}%`}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
