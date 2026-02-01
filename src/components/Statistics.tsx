import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Clock } from 'lucide-react';

interface StatisticsProps {
  predictions: Array<{
    predicted_class: string;
    confidence: number;
    created_at: string;
  }>;
}

export function Statistics({ predictions }: StatisticsProps) {
  const [stats, setStats] = useState({
    total: 0,
    avgConfidence: 0,
    topClass: '',
    recentCount: 0
  });

  useEffect(() => {
    if (predictions.length === 0) return;

    const total = predictions.length;
    const avgConfidence = predictions.reduce((sum, p) => sum + p.confidence, 0) / total;

    const classCounts = predictions.reduce((acc, p) => {
      acc[p.predicted_class] = (acc[p.predicted_class] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topClass = Object.entries(classCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';

    const oneHourAgo = Date.now() - 3600000;
    const recentCount = predictions.filter(
      p => new Date(p.created_at).getTime() > oneHourAgo
    ).length;

    setStats({ total, avgConfidence, topClass, recentCount });
  }, [predictions]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <BarChart3 className="w-6 h-6 text-blue-600" />
        Session Statistics
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <BarChart3 className="w-4 h-4" />
            <p className="text-xs font-medium">Total Predictions</p>
          </div>
          <p className="text-2xl font-bold text-blue-700">{stats.total}</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <TrendingUp className="w-4 h-4" />
            <p className="text-xs font-medium">Avg Confidence</p>
          </div>
          <p className="text-2xl font-bold text-green-700">
            {(stats.avgConfidence * 100).toFixed(1)}%
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center gap-2 text-purple-600 mb-2">
            <BarChart3 className="w-4 h-4" />
            <p className="text-xs font-medium">Most Detected</p>
          </div>
          <p className="text-2xl font-bold text-purple-700">{stats.topClass || '-'}</p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
          <div className="flex items-center gap-2 text-orange-600 mb-2">
            <Clock className="w-4 h-4" />
            <p className="text-xs font-medium">Last Hour</p>
          </div>
          <p className="text-2xl font-bold text-orange-700">{stats.recentCount}</p>
        </div>
      </div>

      {predictions.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Recent Detections</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {predictions.slice(0, 10).map((pred, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded">
                <span className="font-medium text-gray-900">{pred.predicted_class}</span>
                <span className="text-gray-600">{(pred.confidence * 100).toFixed(1)}%</span>
                <span className="text-gray-500 text-xs">
                  {new Date(pred.created_at).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
