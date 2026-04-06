import { motion } from 'motion/react';
import { BarChart2, CheckCircle2, AlertCircle, RefreshCw, ArrowLeft, Download } from 'lucide-react';

interface Result {
  label: string;
  confidence: number;
}

interface ClassificationResultsProps {
  image: string;
  results: Result[];
  onReset: () => void;
}

export default function ClassificationResults({ image, results, onReset }: ClassificationResultsProps) {
  const topResult = results[0];

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-all active:scale-95">
            <Download size={16} />
            Export Report
          </button>
          <button 
            onClick={onReset}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-all active:scale-95 shadow-blue-600/20"
          >
            <RefreshCw size={16} />
            New Analysis
          </button>
        </div>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="border-b border-gray-100 p-4">
            <span className="mono-label">Input Image</span>
          </div>
          <div className="aspect-square bg-gray-50 p-4">
            <img 
              src={image} 
              alt="Uploaded for classification" 
              className="h-full w-full rounded-xl object-cover shadow-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col gap-6"
        >
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <span className="mono-label">Primary Prediction</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle2 size={18} />
              </div>
            </div>
            <h2 className="mb-2 text-4xl font-extrabold tracking-tight text-gray-900">
              {topResult.label}
            </h2>
            <div className="flex items-center gap-3">
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${topResult.confidence * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-blue-600" 
                />
              </div>
              <span className="text-lg font-bold text-blue-600">
                {(topResult.confidence * 100).toFixed(1)}%
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Confident match detected with high probability score.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <span className="mono-label">Alternative Predictions</span>
              <BarChart2 className="text-gray-400" size={18} />
            </div>
            <div className="space-y-6">
              {results.slice(1).map((res, idx) => (
                <div key={idx}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-semibold text-gray-700">{res.label}</span>
                    <span className="text-sm font-medium text-gray-500">{(res.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-50">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${res.confidence * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.6 + (idx * 0.1) }}
                      className="h-full bg-gray-300" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-blue-50 p-6">
            <div className="flex gap-3">
              <AlertCircle className="shrink-0 text-blue-600" size={20} />
              <div>
                <h4 className="text-sm font-bold text-blue-900">Model Insight</h4>
                <p className="mt-1 text-sm leading-relaxed text-blue-700">
                  The CNN identified characteristic features in the upper-left quadrant that strongly correlate with the primary label.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
