import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Search, Filter, Package, Truck, ShieldCheck } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';

export default function Marketplace() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Materials', 'Structural', 'Finishing', 'Tools'];

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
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
            className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden group hover:border-amber-500/50 transition-colors"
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
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-white group-hover:text-amber-500 transition-colors">{product.name}</h3>
                <span className="text-lg font-bold text-white">₹{product.price}</span>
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

              <button className="w-full bg-slate-800 hover:bg-amber-500 text-white py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-amber-500/20">
                <ShoppingCart size={18} /> Add to Order
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
