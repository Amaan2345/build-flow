import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Download, Eye, Layers, Maximize2, X, CheckCircle2, Home, Ruler, Square, IndianRupee } from 'lucide-react';
import { MOCK_PLANS } from '../constants';
import { ProjectPlan } from '../types';

export default function Plans() {
  const [selectedPlan, setSelectedPlan] = useState<ProjectPlan | null>(null);
  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  const handleDownload = (plan: ProjectPlan) => {
    setIsDownloading(plan.id);
    // Simulate PDF generation and download
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = '#'; // In a real app, this would be the PDF URL
      link.download = `${plan.title.replace(/\s+/g, '_')}_Plan.pdf`;
      document.body.appendChild(link);
      // link.click(); // Commented out to avoid actual download in preview if not needed
      document.body.removeChild(link);
      setIsDownloading(null);
      alert(`Downloading ${plan.title} PDF...`);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-white mb-2">Construction Plans</h1>
        <p className="text-slate-400">Access and manage architectural blueprints and site plans.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {MOCK_PLANS.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden group"
          >
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={plan.imageUrl} 
                alt={plan.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6">
                <span className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-bold uppercase tracking-widest rounded-full mb-3 inline-block">
                  {plan.category}
                </span>
                <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
              </div>
              <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => setSelectedPlan(plan)}
                  className="p-3 bg-slate-950/80 backdrop-blur-md rounded-xl text-white hover:bg-amber-500 hover:text-slate-950 transition-all"
                >
                  <Maximize2 size={20} />
                </button>
              </div>
            </div>
            <div className="p-8">
              <p className="text-slate-400 mb-8 line-clamp-2">{plan.description}</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Format</span>
                  <span className="text-sm font-semibold text-white flex items-center gap-2">
                    <FileText size={14} className="text-amber-500" /> PDF / DWG
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Layers</span>
                  <span className="text-sm font-semibold text-white flex items-center gap-2">
                    <Layers size={14} className="text-blue-500" /> 12 Layers
                  </span>
                </div>
                <div className="flex flex-col gap-1 hidden sm:flex">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Last Updated</span>
                  <span className="text-sm font-semibold text-white">12 Mar 2026</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedPlan(plan)}
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-all"
                >
                  <Eye size={20} /> View Details
                </button>
                <button 
                  onClick={() => handleDownload(plan)}
                  disabled={isDownloading === plan.id}
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/10 disabled:opacity-50"
                >
                  {isDownloading === plan.id ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                      <Download size={20} />
                    </motion.div>
                  ) : (
                    <Download size={20} />
                  )}
                  {isDownloading === plan.id ? 'Preparing...' : 'Download'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlan(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedPlan(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-slate-950/50 hover:bg-slate-950 text-white rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col lg:flex-row h-full max-h-[90vh] overflow-y-auto">
                <div className="lg:w-1/2 h-64 lg:h-auto">
                  <img 
                    src={selectedPlan.imageUrl} 
                    alt={selectedPlan.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="lg:w-1/2 p-8 lg:p-12 space-y-8">
                  <div>
                    <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 inline-block">
                      {selectedPlan.category}
                    </span>
                    <h2 className="text-3xl font-bold text-white mb-4">{selectedPlan.title}</h2>
                    <p className="text-slate-400 leading-relaxed">{selectedPlan.details}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Square size={16} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Total Area</span>
                      </div>
                      <p className="text-lg font-bold text-white">{selectedPlan.specifications?.area}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Layers size={16} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Floors</span>
                      </div>
                      <p className="text-lg font-bold text-white">{selectedPlan.specifications?.floors}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Home size={16} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Configuration</span>
                      </div>
                      <p className="text-lg font-bold text-white">{selectedPlan.specifications?.rooms}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-slate-500">
                        <IndianRupee size={16} />
                        <span className="text-[10px] uppercase font-bold tracking-wider">Est. Cost</span>
                      </div>
                      <p className="text-lg font-bold text-white">{selectedPlan.specifications?.estimatedCost}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Features Included</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {['3D Renderings', 'Structural Plans', 'Electrical Layout', 'Plumbing Details'].map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-slate-400">
                          <CheckCircle2 size={16} className="text-emerald-500" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={() => handleDownload(selectedPlan)}
                      disabled={isDownloading === selectedPlan.id}
                      className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-600 transition-all shadow-xl shadow-amber-500/20 disabled:opacity-50"
                    >
                      <Download size={24} />
                      {isDownloading === selectedPlan.id ? 'Generating PDF...' : 'Download Full PDF Plan'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
