import { BookOpen, X } from 'lucide-react';
import { ASL_CLASSES } from '../lib/aslModel';

interface ASLReferenceProps {
  onClose: () => void;
}

export function ASLReference({ onClose }: ASLReferenceProps) {
  const letters = ASL_CLASSES.filter(c => c.length === 1);
  const special = ASL_CLASSES.filter(c => c.length > 1);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full my-8">
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white rounded-t-lg">
          <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            ASL Alphabet Reference
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Letters (A-Z)</h4>
            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-13 gap-3">
              {letters.map((letter) => (
                <div
                  key={letter}
                  className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-200 hover:border-blue-400 transition"
                >
                  <span className="text-2xl font-bold text-blue-700">{letter}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Special Signs</h4>
            <div className="grid grid-cols-3 gap-4">
              {special.map((sign) => (
                <div
                  key={sign}
                  className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-2 border-green-200 hover:border-green-400 transition"
                >
                  <span className="text-lg font-bold text-green-700">{sign}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> This system can detect all 29 ASL signs including A-Z letters and special commands (SPACE, DELETE, NOTHING).
              Upload an image or use your camera to detect signs in real-time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
