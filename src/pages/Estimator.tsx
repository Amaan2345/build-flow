import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, Sparkles, ArrowRight, CheckCircle2, DollarSign, Clock, ListChecks, Loader2, XCircle } from 'lucide-react';
import { getProjectEstimate } from '../services/geminiService';

export default function Estimator() {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<any>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handleEstimate = async () => {
    if (!description.trim()) return;
    
    // Cancel any existing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    
    setLoading(true);
    setEstimate(null);

    try {
      const data = await getProjectEstimate(description, controller.signal);
      setEstimate(data);
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('Estimate request cancelled');
      } else {
        console.error(error);
      }
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false);
        abortControllerRef.current = null;
      }
    }
  };

  const handleCancel = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-500 text-sm font-bold border border-amber-500/20">
          <Sparkles size={16} /> AI-Powered Projections
        </div>
        <h1 className="text-4xl font-bold text-white">Project Cost Estimator</h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Describe your construction project in detail and our AI will generate a comprehensive cost breakdown and timeline.
        </p>
      </header>

      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Project Description</label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., A 2000 sq ft modern residential home with 3 bedrooms, 2 bathrooms, and a focus on sustainable materials..."
            className="w-full h-40 bg-slate-950 border border-slate-800 rounded-2xl p-6 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none transition-all"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={handleEstimate}
            disabled={loading || !description.trim()}
            className="flex-1 py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold rounded-2xl flex items-center justify-center gap-3 transition-all text-lg shadow-xl shadow-amber-500/20"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={24} /> Analyzing Project...
              </>
            ) : (
              <>
                Generate Estimate <ArrowRight size={24} />
              </>
            )}
          </button>
          
          {loading && (
            <button 
              onClick={handleCancel}
              className="py-4 px-6 bg-slate-800 hover:bg-rose-500/20 hover:text-rose-500 border border-slate-700 hover:border-rose-500/50 text-slate-400 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all group"
            >
              <XCircle size={24} className="group-hover:scale-110 transition-transform" /> Cancel
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {estimate && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                <div className="p-3 bg-emerald-500/10 rounded-xl w-fit mb-4">
                  <DollarSign className="text-emerald-500" size={24} />
                </div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Total Estimated Cost</p>
                <p className="text-3xl font-bold text-white">₹{estimate.totalEstimate?.toLocaleString()}</p>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                <div className="p-3 bg-blue-500/10 rounded-xl w-fit mb-4">
                  <Clock className="text-blue-500" size={24} />
                </div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Estimated Timeline</p>
                <p className="text-3xl font-bold text-white">{estimate.timeline}</p>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                <div className="p-3 bg-purple-500/10 rounded-xl w-fit mb-4">
                  <ListChecks className="text-purple-500" size={24} />
                </div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Items Breakdown</p>
                <p className="text-3xl font-bold text-white">{estimate.breakdown?.length} Categories</p>
              </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden">
              <div className="p-6 border-b border-slate-800 bg-slate-800/30">
                <h2 className="text-xl font-bold text-white">Cost Breakdown</h2>
              </div>
              <div className="divide-y divide-slate-800">
                {estimate.breakdown?.map((item: any, i: number) => (
                  <div key={i} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-white">{item.item}</h4>
                      <p className="text-sm text-slate-500">{item.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-bold text-amber-500">₹{item.cost?.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
              <h2 className="text-xl font-bold text-white mb-6">Expert Recommendations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {estimate.recommendations?.map((rec: string, i: number) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={18} />
                    <p className="text-sm text-slate-300">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
