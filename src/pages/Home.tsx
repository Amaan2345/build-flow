import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Package, 
  Clock, 
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Calculator,
  Briefcase
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { User } from '../types';

const StatCard = ({ label, value, trend, icon: Icon, color }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      <div className="flex items-center gap-1 text-emerald-500 text-sm font-medium">
        <TrendingUp size={16} />
        {trend}
      </div>
    </div>
    <div className="flex flex-col">
      <span className="text-slate-400 text-sm font-medium mb-1">{label}</span>
      <span className="text-2xl font-bold text-white">{value}</span>
    </div>
  </motion.div>
);

export default function Home() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('buildflow_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const role = user?.role || 'visitor';

  return (
    <div className="space-y-10">
      <header>
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2 py-1 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-widest">
            {role} Overview
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">
          {role === 'worker' ? 'Your Work Dashboard' : 'Project Overview'}
        </h1>
        <p className="text-slate-400">
          {role === 'worker' 
            ? 'Manage your shifts, view job offers and track your earnings.' 
            : 'Welcome back! Here\'s what\'s happening with your construction projects today.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {role === 'worker' ? (
          <>
            <StatCard label="Jobs Completed" value="12" trend="+2" icon={CheckCircle2} color="bg-emerald-500" />
            <StatCard label="Total Earnings" value="₹45,200" trend="+12%" icon={TrendingUp} color="bg-blue-500" />
            <StatCard label="Active Bids" value="3" trend="High" icon={Briefcase} color="bg-purple-500" />
            <StatCard label="Avg. Rating" value="4.9" trend="Stable" icon={Users} color="bg-amber-500" />
          </>
        ) : (
          <>
            <StatCard label="Active Workers" value="24" trend="+12%" icon={Users} color="bg-blue-500" />
            <StatCard label="Material Orders" value="156" trend="+5%" icon={Package} color="bg-amber-500" />
            <StatCard label="Pending Estimates" value="8" trend="-2%" icon={Clock} color="bg-purple-500" />
            <StatCard label="Completion Rate" value="78%" trend="+8%" icon={CheckCircle2} color="bg-emerald-500" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Recent Activity</h2>
              <button className="text-amber-500 text-sm font-medium hover:underline">View All</button>
            </div>
            <div className="space-y-6">
              {[
                { title: 'Cement Delivery Confirmed', time: '2 hours ago', status: 'Completed', color: 'text-emerald-500' },
                { title: 'New Worker Request: Electrical', time: '5 hours ago', status: 'Pending', color: 'text-amber-500' },
                { title: 'Project Estimate: Site B', time: 'Yesterday', status: 'Review', color: 'text-blue-500' },
                { title: 'Steel Supply Delay', time: '2 days ago', status: 'Alert', color: 'text-rose-500' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-800/50">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-wider ${item.color}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-amber-500 rounded-2xl p-6 text-slate-950 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Need an Estimate?</h3>
              <p className="text-slate-900/70 text-sm mb-6">Use our AI-powered tool to get instant cost projections for your next build.</p>
              <button className="bg-slate-950 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-900 transition-colors">
                Try AI Estimator <ArrowUpRight size={18} />
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Calculator size={180} />
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Upcoming Schedule</h2>
            <div className="space-y-4">
              {[
                { date: '18 Mar', event: 'Site Inspection', time: '09:00 AM' },
                { date: '20 Mar', event: 'Dealer Meeting', time: '02:30 PM' },
                { date: '22 Mar', event: 'Foundation Pour', time: '07:00 AM' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center w-12 h-12 bg-slate-800 rounded-xl border border-slate-700">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">{item.date.split(' ')[1]}</span>
                    <span className="text-sm font-bold text-white">{item.date.split(' ')[0]}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{item.event}</h4>
                    <p className="text-xs text-slate-500">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
