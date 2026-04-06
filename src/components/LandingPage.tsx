import { motion } from 'motion/react';
import { Brain, Cpu, Zap, Layers, ChevronRight, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const features = [
    {
      icon: <Brain className="text-blue-500" size={24} />,
      title: "Advanced CNN Architecture",
      description: "Leveraging state-of-the-art convolutional neural networks for high-precision image analysis."
    },
    {
      icon: <Zap className="text-amber-500" size={24} />,
      title: "Real-time Inference",
      description: "Get classification results in milliseconds with our optimized backend inference engine."
    },
    {
      icon: <Layers className="text-emerald-500" size={24} />,
      title: "Multi-class Support",
      description: "Our model is trained on diverse datasets to recognize hundreds of distinct categories."
    },
    {
      icon: <Cpu className="text-purple-500" size={24} />,
      title: "Edge Optimization",
      description: "Lightweight model weights ensure fast loading and minimal resource consumption."
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-50/50 blur-3xl opacity-50" />
      <div className="absolute top-1/2 -right-24 h-96 w-96 rounded-full bg-purple-50/50 blur-3xl opacity-50" />

      <header className="relative z-10 mx-auto max-w-7xl px-6 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-blue-600 p-2 text-white shadow-lg shadow-blue-500/20">
              <Brain size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">NeuralView</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">Technology</a>
            <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">API Docs</a>
            <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">About</a>
            <button 
              onClick={onStart}
              className="rounded-full bg-gray-900 px-5 py-2 text-sm font-semibold text-white hover:bg-gray-800 transition-all active:scale-95 shadow-sm"
            >
              Get Started
            </button>
          </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 ring-1 ring-inset ring-blue-600/20">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
              </span>
              v2.4 Inference Engine Live
            </div>
            <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Precision <span className="text-blue-600">Classification</span> for the Modern Web.
            </h1>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-gray-600">
              NeuralView provides a seamless interface for deep learning image classification. 
              Upload your data and get instant, high-confidence results powered by 
              advanced convolutional neural networks.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onStart}
                className="group flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30 active:scale-95"
              >
                Launch Classifier
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
              </button>
              <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-8 py-4 text-lg font-bold text-gray-900 shadow-sm transition-all hover:bg-gray-50 active:scale-95">
                View Demo
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 p-4 shadow-2xl">
              <img 
                src="https://picsum.photos/seed/neural/1200/800" 
                alt="Neural Network Visualization" 
                className="rounded-2xl object-cover shadow-inner"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-panel rounded-xl p-4 shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="mono-label">Inference Status</span>
                    <span className="text-[10px] font-bold text-green-500 uppercase">Active</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "85%" }}
                      transition={{ duration: 1.5, delay: 1 }}
                      className="h-full bg-blue-500" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-32 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
              className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-xl bg-gray-50 p-3">
                {feature.icon}
              </div>
              <h3 className="mb-2 font-bold text-gray-900">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
