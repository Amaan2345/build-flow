import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogIn, 
  UserPlus, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  Construction,
  ChevronDown,
  ShieldCheck,
  Briefcase,
  Building2
} from 'lucide-react';
import { storage } from '../services/storage';

type AuthMode = 'login' | 'signup';
type UserRole = 'customer' | 'worker' | 'contractor';

export default function Auth() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [role, setRole] = useState<UserRole>('customer');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const email = formData.get('email') as string;
    const name = formData.get('name') as string;

    // Simulate auth and save user with role
    let mockUser: any;

    if (mode === 'login') {
      // Check if user exists in storage
      const existingUser = storage.getUserByEmail(email);
      
      if (existingUser) {
        mockUser = existingUser;
      } else if (email.toLowerCase().includes('adnan')) {
        // Special case for Adnan as requested
        mockUser = {
          id: 'worker-adnan',
          name: 'Adnan Shaikh',
          email: email,
          role: 'worker',
          avatar: 'https://picsum.photos/seed/adnan/100/100'
        };
        storage.saveUser(mockUser);
      } else if (email.toLowerCase().includes('admin')) {
        mockUser = {
          id: 'admin-1',
          name: 'Mohammed Adnan',
          email: email,
          role: 'admin',
          avatar: 'https://picsum.photos/seed/admin/100/100'
        };
        storage.saveUser(mockUser);
      } else {
        // Default for new login without signup (for demo convenience)
        mockUser = {
          id: Math.random().toString(36).substr(2, 9),
          name: 'Guest User',
          email: email,
          role: 'customer',
          avatar: `https://picsum.photos/seed/${Math.random()}/100/100`
        };
        storage.saveUser(mockUser);
      }
    } else {
      mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: name || 'New User',
        email: email,
        role: role,
        avatar: `https://picsum.photos/seed/${Math.random()}/100/100`
      };

      // Save user to general users list
      storage.saveUser(mockUser);

      // If signing up as a worker, add to workers list immediately
      if (role === 'worker') {
        storage.addWorker({
          name: mockUser.name,
          specialty: 'New Worker', // Default specialty
          hourlyRate: 0, // Will be updated later
          phone: '+910000000000', // Default phone
          image: mockUser.avatar
        });
      } else if (role === 'contractor') {
        storage.addContractor({
          name: mockUser.name,
          companyName: 'New Construction Co.',
          specialty: 'General Contractor',
          image: mockUser.avatar,
          phone: '+910000000000'
        });
      }
    }

    setTimeout(() => {
      localStorage.setItem('buildflow_user', JSON.stringify(mockUser));
      setLoading(false);
      window.location.href = '/';
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-amber-500/30 mb-4">
            <Construction size={28} />
          </div>
          <h1 className="text-2xl font-bold text-white">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-slate-400 text-sm">
            {mode === 'login' ? 'Enter your details to access BuildFlow' : 'Join our construction ecosystem today'}
          </p>
          {mode === 'login' && (
            <p className="text-[10px] text-amber-500/50 mt-2">
              Tip: Use an email with "admin" to log in as administrator.
            </p>
          )}
        </div>

        <div className="flex p-1 bg-slate-950 rounded-2xl mb-8">
          <button 
            onClick={() => setMode('login')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'login' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setMode('signup')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'signup' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AnimatePresence mode="wait">
            {mode === 'signup' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-5 overflow-hidden"
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input required name="name" type="text" placeholder="John Doe" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Register As</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                      {role === 'customer' && <ShieldCheck size={18} />}
                      {role === 'worker' && <Briefcase size={18} />}
                      {role === 'contractor' && <Building2 size={18} />}
                    </div>
                    <select 
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-10 text-white focus:ring-2 focus:ring-amber-500/50 outline-none appearance-none cursor-pointer"
                    >
                      <option value="customer">Customer / Project Owner</option>
                      <option value="worker">Skilled Worker</option>
                      <option value="contractor">Construction Contractor</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input required name="email" type="email" placeholder="name@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input required type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-amber-500/50 outline-none" />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold rounded-2xl flex items-center justify-center gap-3 transition-all text-lg shadow-xl shadow-amber-500/20 mt-4"
          >
            {loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                <Construction size={24} />
              </motion.div>
            ) : (
              <>
                {mode === 'login' ? 'Login' : 'Create Account'} <ArrowRight size={20} />
              </>
            )}
          </button> 
        </form> 

        <div className="mt-8 text-center">
          <p className="text-slate-500 text-sm">
            {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-amber-500 font-bold hover:underline"
            >
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
