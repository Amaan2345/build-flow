import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, Filter, Package, Truck, ShieldCheck, CheckCircle2, Plus, Minus, X, ShoppingBag, Trash2 } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useOrders } from '../OrderContext';
import { Product } from '../types';

export default function Marketplace() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [showCart, setShowCart] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { addOrder, orders, removeOrder, confirmOrders } = useOrders();

  const categories = ['All', 'Materials', 'Structural', 'Finishing', 'Tools'];

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta)
    }));
  };

  const handleAddToOrder = (product: Product) => {
    const qty = quantities[product.id] || 1;
    addOrder(product, qty);
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const handleConfirmOrder = () => {
    const savedUser = localStorage.getItem('buildflow_user');
    const userName = savedUser ? JSON.parse(savedUser).name : 'A customer';
    
    confirmOrders(userName);
    setShowCart(false);
    setShowSuccessModal(true);
  };

  const cartItems = orders
    .filter(order => order.status === 'pending')
    .map(order => {
      const product = MOCK_PRODUCTS.find(p => p.id === order.itemId);
      return { ...order, product };
    }).filter(item => item.product);

  return (
    <div className="space-y-8 relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Marketplace</h1>
          <p className="text-slate-400">Source high-quality materials from verified dealers.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search materials..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 w-full md:w-64"
            />
          </div>
          <button 
            onClick={() => setShowCart(true)}
            className="relative p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors"
          >
            <ShoppingBag size={20} />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-slate-950">
                {cartItems.length}
              </span>
            )}
          </button>
          <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              category === cat 
                ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20" 
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden group hover:border-amber-500/50 transition-colors flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 px-2 py-1 bg-slate-950/80 backdrop-blur-md rounded text-[10px] font-bold text-amber-500 uppercase tracking-wider">
                {product.category}
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-white group-hover:text-amber-500 transition-colors">{product.name}</h3>
                <div className="text-right">
                  <span className="text-lg font-bold text-white block">₹{product.price}</span>
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">per {product.unit}</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mb-4 flex items-center gap-1">
                <Package size={12} /> {product.dealer}
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <Truck size={14} className="text-amber-500" />
                  <span>Next Day Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                  <ShieldCheck size={14} className="text-emerald-500" />
                  <span>Quality Assured</span>
                </div>
              </div>

              <div className="mt-auto space-y-4">
                <div className="flex items-center justify-between bg-slate-950/50 rounded-xl p-1 border border-slate-800">
                  <button 
                    onClick={() => handleQuantityChange(product.id, -1)}
                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="text-sm font-bold text-white w-8 text-center">
                    {quantities[product.id] || 1}
                  </span>
                  <button 
                    onClick={() => handleQuantityChange(product.id, 1)}
                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button 
                  onClick={() => handleAddToOrder(product)}
                  disabled={addedItems[product.id]}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 group-hover:shadow-lg ${
                    addedItems[product.id] 
                      ? "bg-emerald-500 text-white" 
                      : "bg-slate-800 hover:bg-amber-500 text-white group-hover:shadow-amber-500/20"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {addedItems[product.id] ? (
                      <motion.div
                        key="added"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 size={18} /> Added
                      </motion.div>
                    ) : (
                      <motion.div
                        key="add"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <ShoppingCart size={18} /> Add to Order
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Order List</h2>
                    <p className="text-xs text-slate-500">{cartItems.length} items added</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-slate-600">
                      <ShoppingCart size={32} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Your list is empty</h3>
                      <p className="text-sm text-slate-500">Add materials to see them here.</p>
                    </div>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-2xl border border-slate-800/50"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                        <img src={item.product?.image} alt={item.product?.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-white truncate">{item.product?.name}</h4>
                        <p className="text-xs text-slate-500">
                          {item.quantity} {item.product?.unit} × ₹{item.product?.price}
                        </p>
                        <p className="text-sm font-bold text-amber-500 mt-1">
                          ₹{(item.quantity * (item.product?.price || 0)).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-wider">
                          {item.status}
                        </span>
                        <button 
                          onClick={() => removeOrder(item.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                          title="Remove from list"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="p-6 border-t border-slate-800 bg-slate-900/80 backdrop-blur-md">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-slate-400 font-medium">Total Amount</span>
                    <span className="text-2xl font-bold text-white">
                      ₹{cartItems.reduce((sum, item) => sum + (item.quantity * (item.product?.price || 0)), 0).toLocaleString()}
                    </span>
                  </div>
                  <button 
                    onClick={handleConfirmOrder}
                    className="w-full py-4 bg-amber-500 text-slate-950 font-bold rounded-2xl hover:bg-amber-600 transition-all shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2"
                  >
                    Confirm Order <CheckCircle2 size={20} />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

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
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Order Confirmed!</h2>
              <p className="text-slate-400 mb-8">Your material order has been placed successfully. You can track its status in your dashboard.</p>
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
