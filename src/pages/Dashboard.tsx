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
  User as UserIcon,
  Save,
  Edit2,
  Building2,
  Trash2,
  LogOut
} from 'lucide-react';
import { User, Worker, Contractor } from '../types';
import { useEffect, useState } from 'react';
import { useNotifications } from '../NotificationContext';
import { useOrders } from '../OrderContext';
import { cn } from '../lib/utils';
import { storage } from '../services/storage';
import { MOCK_PRODUCTS } from '../constants';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [workerProfile, setWorkerProfile] = useState<Worker | null>(null);
  const [contractorProfile, setContractorProfile] = useState<Contractor | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedSkills, setEditedSkills] = useState('');
  const [editedSpecialty, setEditedSpecialty] = useState('');
  const [editedCompany, setEditedCompany] = useState('');
  const [editedRate, setEditedRate] = useState(0);
  const [editedPhone, setEditedPhone] = useState('');
  
  const { bookings, updateBookingStatus } = useNotifications();
  const { orders, removeOrder } = useOrders();

  useEffect(() => {
    const saved = localStorage.getItem('buildflow_user');
    if (saved) {
      const userData = JSON.parse(saved);
      setUser(userData);
      
      if (userData.role === 'worker') {
        const profile = storage.getWorkerByEmail(userData.name);
        if (profile) {
          setWorkerProfile(profile);
          setEditedSpecialty(profile.specialty);
          setEditedRate(profile.hourlyRate);
          setEditedPhone(profile.phone || '');
        }
      } else if (userData.role === 'contractor') {
        const profile = storage.getContractors().find(c => c.name.toLowerCase() === userData.name.toLowerCase());
        if (profile) {
          setContractorProfile(profile);
          setEditedSpecialty(profile.specialty);
          setEditedCompany(profile.companyName);
        }
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('buildflow_user');
    window.location.href = '/auth';
  };

  const handleSaveProfile = () => {
    if (user) {
      if (user.role === 'worker' && workerProfile) {
        const updated = storage.updateWorker(workerProfile.id, {
          specialty: editedSpecialty,
          hourlyRate: editedRate,
          phone: editedPhone
        });
        if (updated) {
          setWorkerProfile(updated);
          setIsEditing(false);
          alert('Profile updated successfully!');
        }
      } else if (user.role === 'contractor' && contractorProfile) {
        const updated = storage.updateContractor(contractorProfile.id, {
          specialty: editedSpecialty,
          companyName: editedCompany
        });
        if (updated) {
          setContractorProfile(updated);
          setIsEditing(false);
          alert('Profile updated successfully!');
        }
      }
    }
  };

  const role = user?.role || 'admin';

  const userBookings = bookings.filter(b => 
    role === 'customer' ? b.customerId === user?.id : b.providerId === user?.id
  );

  const getStats = () => {
    const acceptedBookings = userBookings.filter(b => b.status === 'accepted');
    const pendingBookings = userBookings.filter(b => b.status === 'pending');

    switch (role) {
      case 'worker':
        // Calculate earnings: assuming 8 hours per accepted booking for demo
        const earnings = acceptedBookings.length * (workerProfile?.hourlyRate || 0) * 8;
        return [
          { label: 'Total Earnings', value: `₹${earnings.toLocaleString()}`, icon: IndianRupee, color: 'text-emerald-500', trend: earnings > 0 ? '+100%' : '0%' },
          { label: 'Jobs Completed', value: acceptedBookings.length.toString(), icon: CheckCircle2, color: 'text-blue-500', trend: `+${acceptedBookings.length}` },
          { label: 'Avg. Rating', value: workerProfile?.rating?.toString() || '0.0', icon: Star, color: 'text-amber-500', trend: 'Stable' },
          { label: 'Active Bids', value: pendingBookings.length.toString(), icon: Briefcase, color: 'text-purple-500', trend: pendingBookings.length > 0 ? 'Active' : 'None' },
        ];
      case 'contractor':
        // Assuming a fixed project fee for contractors for now
        const contractorEarnings = acceptedBookings.length * 50000; 
        return [
          { label: 'Total Revenue', value: `₹${contractorEarnings.toLocaleString()}`, icon: IndianRupee, color: 'text-emerald-500', trend: contractorEarnings > 0 ? 'Active' : '0%' },
          { label: 'Active Projects', value: acceptedBookings.length.toString(), icon: CheckCircle2, color: 'text-blue-500', trend: `+${acceptedBookings.length}` },
          { label: 'Avg. Rating', value: contractorProfile?.rating?.toString() || '0.0', icon: Star, color: 'text-amber-500', trend: 'Stable' },
          { label: 'Pending Requests', value: pendingBookings.length.toString(), icon: Clock, color: 'text-purple-500', trend: pendingBookings.length > 0 ? 'Needs attention' : 'None' },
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
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-1 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-widest">
              {role} Dashboard
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name || 'Mohammed'}!</h1>
          <p className="text-slate-400">Here's what's happening with your construction projects today.</p>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl font-bold hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/5"
        >
          <LogOut size={20} />
          Logout Account
        </button>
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
          {/* Admin Management Section */}
          {role === 'admin' && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Users className="text-amber-500" /> 
                  Platform Management
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                  onClick={() => window.location.href = '/workers'}
                  className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl hover:bg-slate-800/50 transition-all text-left"
                >
                  <h4 className="font-bold text-white mb-1">Manage Workers</h4>
                  <p className="text-xs text-slate-500">Approve, edit or remove worker profiles from the platform.</p>
                </button>
                <button 
                  onClick={() => window.location.href = '/contractors'}
                  className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl hover:bg-slate-800/50 transition-all text-left"
                >
                  <h4 className="font-bold text-white mb-1">Manage Contractors</h4>
                  <p className="text-xs text-slate-500">Review contractor applications and manage active partnerships.</p>
                </button>
              </div>
            </div>
          )}

          {/* Worker Profile Section */}
          {role === 'worker' && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <UserIcon className="text-amber-500" /> 
                  My Professional Profile
                </h2>
                <button 
                  onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  className="flex items-center gap-2 text-sm font-bold text-amber-500 hover:underline"
                >
                  {isEditing ? <><Save size={16} /> Save Profile</> : <><Edit2 size={16} /> Edit Profile</>}
                </button>
              </div>
              
              {!workerProfile ? (
                <div className="p-8 text-center border border-dashed border-slate-800 rounded-2xl">
                  <p className="text-slate-500 text-sm mb-4">You haven't created a professional profile yet.</p>
                  <button 
                    onClick={() => window.location.href = '/register-worker'}
                    className="px-6 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl hover:bg-amber-600 transition-all"
                  >
                    Create Profile Now
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Specialty</p>
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={editedSpecialty}
                          onChange={(e) => setEditedSpecialty(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                        />
                      ) : (
                        <p className="text-sm font-bold text-white">{workerProfile.specialty}</p>
                      )}
                    </div>
                    <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Hourly Rate (₹)</p>
                      {isEditing ? (
                        <input 
                          type="number" 
                          value={editedRate}
                          onChange={(e) => setEditedRate(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                        />
                      ) : (
                        <p className="text-sm font-bold text-white">₹{workerProfile.hourlyRate}/hr</p>
                      )}
                    </div>
                    <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Phone Number (WhatsApp)</p>
                      {isEditing ? (
                        <input 
                          type="tel" 
                          value={editedPhone}
                          onChange={(e) => setEditedPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                        />
                      ) : (
                        <p className="text-sm font-bold text-white">{workerProfile.phone || 'Not set'}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Skills & Expertise</p>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">Verified</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['Masonry', 'Structural Work', 'Blueprint Reading', 'Safety Certified'].map(skill => (
                        <span key={skill} className="px-2 py-1 rounded bg-slate-800 text-xs text-slate-300 border border-slate-700">{skill}</span>
                      ))}
                      {isEditing && (
                        <button className="px-2 py-1 rounded border border-dashed border-slate-700 text-xs text-slate-500 hover:text-amber-500 hover:border-amber-500 transition-all">
                          + Add Skill
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Contractor Profile Section */}
          {role === 'contractor' && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Building2 className="text-amber-500" /> 
                  Company Profile
                </h2>
                <button 
                  onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  className="flex items-center gap-2 text-sm font-bold text-amber-500 hover:underline"
                >
                  {isEditing ? <><Save size={16} /> Save Profile</> : <><Edit2 size={16} /> Edit Profile</>}
                </button>
              </div>
              
              {!contractorProfile ? (
                <div className="p-8 text-center border border-dashed border-slate-800 rounded-2xl">
                  <p className="text-slate-500 text-sm mb-4">You haven't created a company profile yet.</p>
                  <button 
                    onClick={() => window.location.href = '/register-contractor'}
                    className="px-6 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl hover:bg-amber-600 transition-all"
                  >
                    Create Profile Now
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Company Name</p>
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={editedCompany}
                          onChange={(e) => setEditedCompany(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                        />
                      ) : (
                        <p className="text-sm font-bold text-white">{contractorProfile.companyName}</p>
                      )}
                    </div>
                    <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Specialty</p>
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={editedSpecialty}
                          onChange={(e) => setEditedSpecialty(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                        />
                      ) : (
                        <p className="text-sm font-bold text-white">{contractorProfile.specialty}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Certifications</p>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">Verified</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['ISO 9001', 'Safety First', 'Green Build'].map(cert => (
                        <span key={cert} className="px-2 py-1 rounded bg-slate-800 text-xs text-slate-300 border border-slate-700">{cert}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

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

          {/* Order History Section */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 mb-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Package className="text-amber-500" /> 
                Order History
              </h2>
              <span className="text-xs font-bold text-slate-500">{orders.length} Total</span>
            </div>
            
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
                  <p className="text-slate-500 text-sm">No orders placed yet.</p>
                </div>
              ) : (
                orders.map((order) => {
                  const product = MOCK_PRODUCTS.find(p => p.id === order.itemId);
                  return (
                    <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50 gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-800 overflow-hidden shrink-0">
                          <img src={product?.image} alt={product?.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-white truncate">{product?.name}</h4>
                          <p className="text-xs text-slate-500 truncate">
                            Qty: {order.quantity} • ₹{((product?.price || 0) * order.quantity).toLocaleString()} • {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className={cn(
                          "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                          order.status === 'pending' && "bg-amber-500/10 text-amber-500",
                          order.status === 'confirmed' && "bg-emerald-500/10 text-emerald-500",
                          order.status === 'delivered' && "bg-blue-500/10 text-blue-500"
                        )}>
                          {order.status}
                        </span>
                        <button 
                          onClick={() => removeOrder(order.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                          title="Cancel Order"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })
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
              {userBookings.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-slate-800 rounded-2xl">
                  <p className="text-slate-500 text-sm">No recent activity.</p>
                </div>
              ) : (
                userBookings.slice(0, 5).map((booking) => (
                  <div key={booking.id} className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                      <Briefcase size={20} className={cn(
                        booking.status === 'accepted' ? 'text-emerald-500' : 
                        booking.status === 'rejected' ? 'text-rose-500' : 'text-amber-500'
                      )} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-white">
                          {role === 'customer' ? `Booking with ${booking.providerName}` : `Request from ${booking.customerName}`}
                        </h4>
                        <span className="text-xs text-slate-500">{new Date(booking.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-slate-400">
                        Status: <span className="capitalize font-medium">{booking.status}</span>. {booking.details}
                      </p>
                    </div>
                  </div>
                ))
              )}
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
