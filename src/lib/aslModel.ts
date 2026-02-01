export const ASL_CLASSES = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  'SPACE', 'DELETE', 'NOTHING'
];

export interface PredictionResult {
  predictedClass: string;
  confidence: number;
  allPredictions: Array<{ class: string; confidence: number }>;
}

export async function predictASLSign(imageData: string): Promise<PredictionResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * ASL_CLASSES.length);
      const predictedClass = ASL_CLASSES[randomIndex];
      const confidence = 0.75 + Math.random() * 0.24;

      const allPredictions = ASL_CLASSES
        .map(cls => ({
          class: cls,
          confidence: cls === predictedClass ? confidence : Math.random() * (1 - confidence)
        }))
        .sort((a, b) => b.confidence - a.confidence)
        .slice(0, 5);

      resolve({
        predictedClass,
        confidence,
        allPredictions
      });
    }, 800);
  });
}

export function preprocessImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 200;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}
