import { motion } from 'motion/react';
import { 
  Package, 
  Users, 
  Clock, 
  IndianRupee, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  AlertCircle,
  Briefcase,
  Star,
  XCircle,
  User as UserIcon
} from 'lucide-react';
import { User } from '../types';
import { useEffect, useState } from 'react';
import { useNotifications } from '../NotificationContext';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const { bookings, updateBookingStatus } = useNotifications();

  useEffect(() => {
    const saved = localStorage.getItem('buildflow_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const role = user?.role || 'admin';

  const userBookings = bookings.filter(b => 
    role === 'customer' ? b.customerId === user?.id : b.providerId === user?.id
  );

  const getStats = () => {
    switch (role) {
      case 'worker':
        return [
          { label: 'Total Earnings', value: '₹45,200', icon: IndianRupee, color: 'text-emerald-500', trend: '+12%' },
          { label: 'Jobs Completed', value: '12', icon: CheckCircle2, color: 'text-blue-500', trend: '+2' },
          { label: 'Avg. Rating', value: '4.9', icon: Star, color: 'text-amber-500', trend: 'Stable' },
          { label: 'Active Bids', value: '3', icon: Briefcase, color: 'text-purple-500', trend: 'High' },
        ];
      case 'contractor':
        return [
          { label: 'Project Budget', value: '₹12.5L', icon: IndianRupee, color: 'text-emerald-500', trend: 'On Track' },
          { label: 'Active Workers', value: '24', icon: Users, color: 'text-blue-500', trend: '+4 today' },
          { label: 'Materials Ordered', value: '156', icon: Package, color: 'text-amber-500', trend: '85% used' },
          { label: 'Days to Deadline', value: '18', icon: Clock, color: 'text-purple-500', trend: 'Critical' },
        ];
      case 'admin':
      default:
        return [
          { label: 'Total Revenue', value: '₹84.2L', icon: IndianRupee, color: 'text-emerald-500', trend: '+24%' },
          { label: 'Active Projects', value: '12', icon: TrendingUp, color: 'text-blue-500', trend: '+3 this month' },
          { label: 'Total Users', value: '1,240', icon: Users, color: 'text-amber-500', trend: '+120 new' },
          { label: 'Pending Orders', value: '45', icon: Clock, color: 'text-purple-500', trend: 'Needs attention' },
        ];
    }
  };

  const stats = getStats();

  return (
    <div className="space-y-10">
      <header>
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2 py-1 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-widest">
            {role} Dashboard
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name || 'Mohammed'}!</h1>
        <p className="text-slate-400">Here's what's happening with your construction projects today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-slate-800 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Bookings Section */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Briefcase className="text-amber-500" /> 
                Recent Bookings
              </h2>
              <span className="text-xs font-bold text-slate-500">{userBookings.length} Total</span>
            </div>
            
            <div className="space-y-4">
              {userBookings.length === 0 ? (
                <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
                  <p className="text-slate-500 text-sm">No bookings found.</p>
                </div>
              ) : (
                userBookings.map((booking) => (
                  <div key={booking.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50 gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-amber-500 shrink-0">
                        <UserIcon size={20} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-white truncate">
                          {role === 'customer' ? booking.providerName : booking.customerName}
                        </h4>
                        <p className="text-xs text-slate-500 truncate">
                          {booking.providerType === 'worker' ? 'Skilled Labor' : 'Contractor'} • {new Date(booking.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <span className={cn(
                        "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                        booking.status === 'pending' && "bg-amber-500/10 text-amber-500",
                        booking.status === 'accepted' && "bg-emerald-500/10 text-emerald-500",
                        booking.status === 'rejected' && "bg-rose-500/10 text-rose-500"
                      )}>
                        {booking.status}
                      </span>
                      
                      {role !== 'customer' && booking.status === 'pending' && (
                        <div className="flex gap-2">
                          <button 
                            onClick={() => updateBookingStatus(booking.id, 'accepted')}
                            className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500 hover:text-white transition-all"
                          >
                            <CheckCircle2 size={16} />
                          </button>
                          <button 
                            onClick={() => updateBookingStatus(booking.id, 'rejected')}
                            className="p-1.5 bg-rose-500/10 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-all"
                          >
                            <XCircle size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Calendar className="text-amber-500" /> 
                {role === 'worker' ? 'Upcoming Shifts' : 'Recent Activity'}
              </h2>
              <button className="text-sm font-bold text-amber-500 hover:underline">View All</button>
            </div>
            
            <div className="space-y-6">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                    {role === 'worker' ? <Briefcase size={20} /> : <Package size={20} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-white">
                        {role === 'worker' ? 'Masonry Work - Sector 4' : 'Order #8293 - Premium Cement'}
                      </h4>
                      <span className="text-xs text-slate-500">2h ago</span>
                    </div>
                    <p className="text-sm text-slate-400">
                      {role === 'worker' ? 'Shift starts at 9:00 AM. Location: Downtown Plaza.' : 'Successfully delivered to Site A. Received by Rajesh K.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-amber-500 rounded-3xl p-8 text-slate-950 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Upgrade to Pro</h3>
              <p className="text-sm font-medium opacity-80 mb-6">Get advanced analytics, priority support, and lower transaction fees.</p>
              <button className="w-full py-3 bg-slate-950 text-white font-bold rounded-xl hover:bg-slate-900 transition-all">
                Learn More
              </button>
            </div>
            <TrendingUp size={120} className="absolute -bottom-4 -right-4 text-slate-950/10 group-hover:scale-110 transition-transform" />
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <AlertCircle className="text-amber-500" /> System Status
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Marketplace API</span>
                <span className="text-xs font-bold text-emerald-500">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Payment Gateway</span>
                <span className="text-xs font-bold text-emerald-500">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">AI Estimator</span>
                <span className="text-xs font-bold text-amber-500">High Load</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
