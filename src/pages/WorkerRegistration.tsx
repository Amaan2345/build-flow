import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserPlus, Briefcase, Phone, Mail, MapPin, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { storage } from '../services/storage';

export default function WorkerRegistration() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const name = formData.get('name') as string;
    const specialty = formData.get('specialty') as string;
    const hourlyRate = Number(formData.get('hourlyRate'));
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;

    // Save to storage
    storage.addWorker({
      name: name,
      specialty,
      hourlyRate,
      phone,
      image: `https://picsum.photos/seed/${Math.random()}/400/400`
    });

    // If user is logged in, update their local storage to reflect they have a profile
    const savedUser = localStorage.getItem('buildflow_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user.role === 'worker') {
        // Just ensuring the name matches for our simple storage lookup
        user.name = name;
        localStorage.setItem('buildflow_user', JSON.stringify(user));
      }
    }

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6 py-20">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg shadow-emerald-500/20"
        >
          <CheckCircle2 size={40} />
        </motion.div>
        <h1 className="text-3xl font-bold text-white">Registration Successful!</h1>
        <p className="text-slate-400">Your profile is being reviewed by our team. You'll receive a notification once it's active.</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="px-8 py-3 bg-amber-500 text-slate-950 font-bold rounded-xl hover:bg-amber-600 transition-all"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">Join as a Skilled Worker</h1>
        <p className="text-slate-400">Register your skills and start getting high-paying construction projects.</p>
      </header>

      <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input required name="name" type="text" placeholder="e.g. Rajesh Kumar" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Specialty</label>
              <div className="relative">
                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <select required name="specialty" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none appearance-none">
                  <option value="">Select Specialty</option>
                  <option value="masonry">Masonry</option>
                  <option value="electrical">Electrical</option>
                  <option value="plumbing">Plumbing</option>
                  <option value="carpentry">Carpentry</option>
                  <option value="painting">Painting</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input required name="phone" type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input required name="email" type="email" placeholder="rajesh@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Location / Service Area</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input required type="text" placeholder="e.g. Mumbai, Maharashtra" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Experience & Skills</label>
            <textarea placeholder="Tell us about your previous projects and expertise..." className="w-full h-32 bg-slate-950 border border-slate-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none resize-none" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Expected Hourly Rate (₹)</label>
            <input required name="hourlyRate" type="number" placeholder="e.g. 500" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold rounded-2xl flex items-center justify-center gap-3 transition-all text-lg shadow-xl shadow-amber-500/20"
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : <>Register My Profile <ArrowRight size={20} /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
