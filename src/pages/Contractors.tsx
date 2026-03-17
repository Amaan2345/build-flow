import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Briefcase, MessageSquare, Search, Filter, CheckCircle2, Building2 } from 'lucide-react';
import { MOCK_CONTRACTORS } from '../constants';
import { useNotifications } from '../NotificationContext';
import { User } from '../types';

export default function Contractors() {
  const [search, setSearch] = useState('');
  const { addBooking } = useNotifications();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('buildflow_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleHire = (contractor: any) => {
    if (!user) {
      alert('Please login to hire a contractor');
      return;
    }
    addBooking({
      customerId: user.id,
      customerName: user.name,
      providerId: contractor.id,
      providerName: contractor.name,
      providerType: 'contractor',
      details: `Hiring request for ${contractor.companyName}.`
    });
    alert(`Hiring request sent to ${contractor.companyName}!`);
  };

  const filteredContractors = MOCK_CONTRACTORS.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.companyName.toLowerCase().includes(search.toLowerCase()) ||
    c.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Contractors</h1>
          <p className="text-slate-400">Partner with top-tier construction firms for large-scale projects.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search contractors..."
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

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredContractors.map((contractor, i) => (
          <motion.div
            key={contractor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all group"
          >
            <div className="flex gap-5 mb-6">
              <div className="relative">
                <img 
                  src={contractor.image} 
                  alt={contractor.name} 
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-800 group-hover:border-amber-500/30 transition-colors"
                  referrerPolicy="no-referrer"
                />
                {contractor.availability && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-slate-950 flex items-center justify-center">
                    <CheckCircle2 size={10} className="text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-500 transition-colors">{contractor.name}</h3>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold">{contractor.rating}</span>
                  </div>
                </div>
                <p className="text-slate-400 text-sm font-medium flex items-center gap-1 mb-2">
                  <Building2 size={14} className="text-amber-500" /> {contractor.companyName}
                </p>
                <p className="text-amber-500 text-xs font-bold uppercase tracking-wider">{contractor.specialty}</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-800/50 mb-6">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Projects Done</p>
                <p className="text-xl font-bold text-white">{contractor.projectsCompleted}+</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Status</p>
                <p className={`text-sm font-bold ${contractor.availability ? 'text-emerald-500' : 'text-slate-500'}`}>
                  {contractor.availability ? 'Accepting Bids' : 'Fully Booked'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 text-white text-sm font-bold hover:bg-slate-700 transition-colors">
                <MessageSquare size={18} /> Contact
              </button>
              <button 
                onClick={() => handleHire(contractor)}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/10"
              >
                Hire Contractor
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
