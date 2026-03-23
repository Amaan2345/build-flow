import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Briefcase, MessageSquare, Search, Filter, CheckCircle2, Building2, Trash2, X } from 'lucide-react';
import { storage } from '../services/storage';
import { useNotifications } from '../NotificationContext';
import { User, Contractor } from '../types';

export default function Contractors() {
  const [search, setSearch] = useState('');
  const { addBooking } = useNotifications();
  const [user, setUser] = useState<User | null>(null);
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });

  useEffect(() => {
    const saved = localStorage.getItem('buildflow_user');
    if (saved) setUser(JSON.parse(saved));
    setContractors(storage.getContractors());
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
    
    setModalContent({
      title: 'Hiring Request Sent!',
      message: `Your request has been sent to ${contractor.companyName}. They will review it and get back to you shortly.`
    });
    setShowSuccessModal(true);
  };

  const handleContact = (contractor: Contractor) => {
    if (!user) {
      alert('Please login to contact a contractor');
      return;
    }

    if (contractor.phone) {
      const cleanPhone = contractor.phone.replace(/\D/g, '');
      const whatsappUrl = `https://wa.me/${cleanPhone}?text=Hi ${contractor.name} from ${contractor.companyName}, I found your profile on BuildFlow and I'm interested in your ${contractor.specialty} services.`;
      window.open(whatsappUrl, '_blank');
    } else {
      setModalContent({
        title: 'Contact Request Sent',
        message: `We've notified ${contractor.name} that you'd like to discuss a project. They will contact you via your registered email/phone.`
      });
      setShowSuccessModal(true);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this contractor?')) {
      storage.deleteContractor(id);
      setContractors(storage.getContractors());
    }
  };

  const filteredContractors = contractors.filter(c => 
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
                  <div className="flex items-center gap-3">
                    {user?.role === 'admin' && (
                      <button 
                        onClick={() => handleDelete(contractor.id)}
                        className="p-1.5 text-slate-500 hover:text-red-500 transition-colors"
                        title="Delete Contractor"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={14} fill="currentColor" />
                      <span className="text-sm font-bold">{contractor.rating}</span>
                    </div>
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
              <button 
                onClick={() => handleContact(contractor)}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 text-white text-sm font-bold hover:bg-slate-700 transition-colors"
              >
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

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccessModal(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[80]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-slate-900 border border-slate-800 p-8 rounded-3xl z-[90] shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-500 mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{modalContent.title}</h2>
              <p className="text-slate-400 mb-8">{modalContent.message}</p>
              <button 
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all"
              >
                Got it, thanks!
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
