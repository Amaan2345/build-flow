import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, IndianRupee, Search, Filter, CheckCircle2, ArrowRight } from 'lucide-react';

const MOCK_JOBS = [
  { id: 'j1', title: 'Luxury Villa Masonry', location: 'Mumbai, MH', budget: '₹15,000 - ₹20,000', duration: '2 Weeks', type: 'Full-time', posted: '2h ago' },
  { id: 'j2', title: 'Commercial Wiring Project', location: 'Bangalore, KA', budget: '₹8,000 - ₹12,000', duration: '5 Days', type: 'Contract', posted: '5h ago' },
  { id: 'j3', title: 'Apartment Plumbing Overhaul', location: 'Delhi, NCR', budget: '₹25,000 - ₹30,000', duration: '1 Month', type: 'Full-time', posted: '1d ago' },
  { id: 'j4', title: 'Custom Furniture Carpentry', location: 'Pune, MH', budget: '₹5,000 - ₹7,000', duration: '3 Days', type: 'Freelance', posted: '2d ago' },
];

export default function JobBoard() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Job Board</h1>
          <p className="text-slate-400">Find the best construction opportunities tailored to your skills.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 w-full md:w-64"
            />
          </div>
          <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_JOBS.map((job, i) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all group flex flex-col md:flex-row md:items-center gap-6"
          >
            <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all">
              <Briefcase size={28} />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-white">{job.title}</h3>
                <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-wider">
                  {job.type}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span className="flex items-center gap-1.5"><MapPin size={14} /> {job.location}</span>
                <span className="flex items-center gap-1.5"><Clock size={14} /> {job.duration}</span>
                <span className="flex items-center gap-1.5 text-emerald-500 font-medium"><IndianRupee size={14} /> {job.budget}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500 font-medium">{job.posted}</span>
              <button className="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl hover:bg-amber-600 transition-all flex items-center gap-2">
                Apply Now <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
