import { motion } from 'motion/react';
import { FileText, Download, Eye, Layers, Maximize2 } from 'lucide-react';
import { MOCK_PLANS } from '../constants';

export default function Plans() {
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
                <button className="p-3 bg-slate-950/80 backdrop-blur-md rounded-xl text-white hover:bg-amber-500 hover:text-slate-950 transition-all">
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
                <button className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-all">
                  <Eye size={20} /> View Details
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/10">
                  <Download size={20} /> Download
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
