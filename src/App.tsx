import { useState } from 'react';
import LandingPage from './components/LandingPage';
import UploadModal from './components/UploadModal';
import ClassificationResults from './components/ClassificationResults';

interface Result {
  label: string;
  confidence: number;
}

export default function App() {
  const [view, setView] = useState<'landing' | 'results'>('landing');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [results, setResults] = useState<Result[]>([]);

  const handleUpload = async (file: File) => {
    // Simulate a backend API call for CNN inference
    return new Promise<void>((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setUploadedImage(imageData);
        
        // Mocked results from a CNN model
        const mockResults: Result[] = [
          { label: "High-Density Circuitry", confidence: 0.942 },
          { label: "Microprocessor Unit", confidence: 0.041 },
          { label: "Motherboard Component", confidence: 0.012 },
          { label: "Silicon Wafer", confidence: 0.005 }
        ];
        
        setTimeout(() => {
          setResults(mockResults);
          setView('results');
          resolve();
        }, 1500);
      };
      reader.readAsDataURL(file);
    });
  };

  const resetApp = () => {
    setView('landing');
    setUploadedImage(null);
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-brand-bg">
      {view === 'landing' ? (
        <LandingPage onStart={() => setIsModalOpen(true)} />
      ) : (
        <ClassificationResults 
          image={uploadedImage!} 
          results={results} 
          onReset={resetApp} 
        />
      )}

      <UploadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onUpload={handleUpload} 
      />
      
      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2 opacity-50 grayscale">
              <div className="rounded bg-gray-900 p-1 text-white">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <span className="text-sm font-bold tracking-tight text-gray-900">NeuralView</span>
            </div>
            <p className="text-sm text-gray-400">
              © 2026 NeuralView AI. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs font-medium text-gray-400 hover:text-gray-900 transition-colors">Privacy Policy</a>
              <a href="#" className="text-xs font-medium text-gray-400 hover:text-gray-900 transition-colors">Terms of Service</a>
              <a href="#" className="text-xs font-medium text-gray-400 hover:text-gray-900 transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
