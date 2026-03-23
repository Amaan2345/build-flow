import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  FileText, 
  Calculator, 
  Menu, 
  Construction,
  Bell,
  UserCircle,
  UserPlus,
  Building2,
  LogIn,
  Briefcase,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { User, UserRole } from './types';
import { NotificationProvider, useNotifications } from './NotificationContext';
import { OrderProvider } from './OrderContext';

// Pages
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Workers from './pages/Workers';
import Plans from './pages/Plans';
import Estimator from './pages/Estimator';
import Dashboard from './pages/Dashboard';
import WorkerRegistration from './pages/WorkerRegistration';
import Contractors from './pages/Contractors';
import Auth from './pages/Auth';
import JobBoard from './pages/JobBoard';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface NavItemProps {
  to: string;
  icon: any;
  label: string;
  active: boolean;
  collapsed: boolean;
  key?: string;
}

const NavItem = ({ to, icon: Icon, label, active, collapsed }: NavItemProps) => (
  <Link
    to={to}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20" 
        : "text-slate-400 hover:bg-slate-800 hover:text-white",
      collapsed && "justify-center px-0"
    )}
  >
    <Icon size={20} className={cn("transition-transform group-hover:scale-110 shrink-0", active ? "text-white" : "text-slate-400")} />
    {!collapsed && <span className="font-medium truncate">{label}</span>}
  </Link>
);

const Sidebar = ({ isOpen, toggle, user, onLogout }: { isOpen: boolean, toggle: () => void, user: User | null, onLogout: () => void }) => {
  const location = useLocation();
  
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Overview', roles: ['admin', 'customer', 'contractor', 'worker'] },
    { to: '/marketplace', icon: ShoppingBag, label: 'Marketplace', roles: ['admin', 'customer', 'contractor'] },
    { to: '/workers', icon: Users, label: 'Find Workers', roles: ['admin', 'customer', 'contractor'] },
    { to: '/contractors', icon: Building2, label: 'Contractors', roles: ['admin', 'customer'] },
    { to: '/jobs', icon: Briefcase, label: 'Job Board', roles: ['admin', 'worker'] },
    { to: '/plans', icon: FileText, label: 'Project Plans', roles: ['admin', 'customer', 'contractor'] },
    { to: '/estimator', icon: Calculator, label: 'AI Estimator', roles: ['admin', 'customer', 'contractor'] },
  ];

  const filteredNavItems = navItems.filter(item => !user || item.roles.includes(user.role));

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggle}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 288 : 80 }}
        className={cn(
          "fixed top-0 left-0 bottom-0 bg-slate-950 border-r border-slate-800 z-50 transition-all duration-300 overflow-hidden",
          !isOpen && "max-lg:-translate-x-full lg:w-20",
          isOpen && "translate-x-0"
        )}
      >
        <div className="flex flex-col h-full p-4">
          <div className={cn("flex items-center gap-3 px-2 mb-10", !isOpen && "justify-center")}>
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-amber-500/30 shrink-0">
              <Construction size={24} />
            </div>
            {isOpen && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-bold text-white tracking-tight whitespace-nowrap"
              >
                Build<span className="text-amber-500">Flow</span>
              </motion.span>
            )}
          </div>

          <nav className="flex-1 space-y-2">
            {filteredNavItems.map(item => (
              <NavItem 
                key={item.to} 
                to={item.to} 
                icon={item.icon} 
                label={item.label} 
                active={location.pathname === item.to} 
                collapsed={!isOpen}
              />
            ))}
            
            <div className={cn("pt-4 pb-2", (!isOpen || (user && (user.role === 'worker' || user.role === 'contractor'))) && "hidden")}>
              <span className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Partner Portal</span>
            </div>
            {!user || (user.role !== 'worker' && user.role !== 'contractor') ? (
              <NavItem to="/auth" icon={UserPlus} label="Register as Partner" active={location.pathname === '/auth'} collapsed={!isOpen} />
            ) : null}
            <NavItem to="/dashboard" icon={UserCircle} label="My Account" active={location.pathname === '/dashboard'} collapsed={!isOpen} />
            {user && (
              <button 
                onClick={onLogout}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-200 group text-slate-400 hover:bg-red-500/10 hover:text-red-500",
                  !isOpen && "justify-center px-0"
                )}
              >
                <LogOut size={20} className="transition-transform group-hover:scale-110 shrink-0" />
                {isOpen && <span className="font-medium truncate">Logout</span>}
              </button>
            )}
          </nav>

          <div className="mt-auto pt-4 border-t border-slate-800">
            {!user && (
              <Link 
                to="/auth"
                className={cn(
                  "flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:bg-amber-500/10 hover:text-amber-500 transition-all mb-4",
                  !isOpen && "justify-center px-0"
                )}
              >
                <LogIn size={20} className="shrink-0" />
                {isOpen && <span className="font-medium">Login</span>}
              </Link>
            )}
            
            <div className={cn("flex items-center gap-3 px-2", !isOpen && "justify-center")}>
              <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 overflow-hidden shrink-0">
                <img src={user?.avatar || "https://picsum.photos/seed/user/100/100"} alt="Avatar" referrerPolicy="no-referrer" />
              </div>
              {isOpen && (
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-semibold text-white truncate">{user?.name || "Guest User"}</span>
                  <span className="text-xs text-slate-500 truncate capitalize">{user?.role || "Visitor"}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const { unreadCount, notifications, markAsRead, updateBookingStatus } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('buildflow_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('buildflow_user');
    setUser(null);
  };

  const handleAction = (notifId: string, bookingId: string, status: 'accepted' | 'rejected') => {
    updateBookingStatus(bookingId, status);
    markAsRead(notifId);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-200 flex">
        <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} user={user} onLogout={handleLogout} />
        
        <main className={cn(
          "flex-1 transition-all duration-300 min-w-0",
          isSidebarOpen ? "lg:ml-72" : "lg:ml-20"
        )}>
          {/* Header */}
          <header className="h-20 border-b border-slate-800 flex items-center justify-between px-6 sticky top-0 bg-slate-950/80 backdrop-blur-md z-30">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
            >
              <Menu size={24} />
            </button>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-full">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Role:</span>
                <span className="text-xs font-bold text-amber-500 capitalize">{user?.role || 'None'}</span>
              </div>
              
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 text-slate-400 hover:text-white transition-colors relative"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-amber-500 rounded-full border-2 border-slate-950 text-[10px] font-bold text-slate-950 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-[calc(100vw-2rem)] sm:w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                        <h3 className="font-bold text-white">Notifications</h3>
                        <button className="text-xs text-amber-500 hover:underline">Mark all as read</button>
                      </div>
                      <div className="max-h-[400px] overflow-y-auto divide-y divide-slate-800">
                        {notifications.length === 0 ? (
                          <div className="p-8 text-center text-slate-500 text-sm">
                            No notifications yet
                          </div>
                        ) : (
                          notifications.map(notif => (
                            <div key={notif.id} className={cn("p-4 hover:bg-slate-800/50 transition-colors", !notif.read && "bg-amber-500/5")}>
                              <div className="flex justify-between items-start mb-1">
                                <h4 className="text-sm font-bold text-white">{notif.title}</h4>
                                <span className="text-[10px] text-slate-500">{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                              <p className="text-xs text-slate-400 mb-3">{notif.message}</p>
                              
                              {notif.type === 'booking_request' && !notif.read && (
                                <div className="flex gap-2">
                                  <button 
                                    onClick={() => handleAction(notif.id, notif.relatedId!, 'accepted')}
                                    className="flex-1 py-1.5 bg-emerald-500 text-white text-[10px] font-bold rounded-lg hover:bg-emerald-600"
                                  >
                                    Accept
                                  </button>
                                  <button 
                                    onClick={() => handleAction(notif.id, notif.relatedId!, 'rejected')}
                                    className="flex-1 py-1.5 bg-slate-800 text-white text-[10px] font-bold rounded-lg hover:bg-slate-700"
                                  >
                                    Reject
                                  </button>
                                </div>
                              )}
                              {!notif.read && notif.type !== 'booking_request' && (
                                <button 
                                  onClick={() => markAsRead(notif.id)}
                                  className="text-[10px] font-bold text-amber-500 hover:underline"
                                >
                                  Mark as read
                                </button>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="h-8 w-px bg-slate-800 mx-2"></div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium hidden sm:inline-block">Project: Downtown Plaza</span>
                <div className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">
                  On Track
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="p-6 lg:p-10 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/workers" element={<Workers />} />
                <Route path="/contractors" element={<Contractors />} />
                <Route path="/jobs" element={<JobBoard />} />
                <Route path="/plans" element={<Plans />} />
                <Route path="/estimator" element={<Estimator />} />
                <Route path="/register-worker" element={<WorkerRegistration />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <NotificationProvider>
      <OrderProvider>
        <AppContent />
      </OrderProvider>
    </NotificationProvider>
  );
}
