'use client';

import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export function CheckoutSummary() {
  const { selectedDesk, selectedChair, accessories, getTotalPrice } = useWorkspaceStore();

  const allSelected = [selectedDesk, selectedChair, ...accessories].filter(Boolean);

  return (
    <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5 shadow-xl flex flex-col h-full">
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-indigo-500/10 rounded-lg">
          <ShoppingCart className="w-5 h-5 text-indigo-400" />
        </div>
        <h2 className="text-lg font-semibold text-white">Your Setup</h2>
      </div>

      <div className="flex-1 overflow-y-auto mb-4 pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        <AnimatePresence>
          {allSelected.map((item) => (
            item && (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex justify-between items-center py-2 border-b border-slate-800/50 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-slate-200">{item.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{item.category}</p>
                </div>
                <p className="text-sm font-semibold text-slate-300">${item.pricePerMonth}</p>
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      <div className="pt-4 border-t border-slate-800 mt-auto">
        <div className="flex justify-between items-center mb-4">
          <p className="text-slate-400 font-medium">Total Monthly</p>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold text-white">${getTotalPrice()}</span>
            <span className="text-slate-500 text-sm">/mo</span>
          </div>
        </div>

        <button className="w-full relative overflow-hidden group bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl transition-all active:scale-[0.98]">
          <span className="relative z-10">Rent Your Setup</span>
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%] bg-no-repeat [background-position:-100%_0,0_0] group-hover:[transition:background-position_1.5s_ease] group-hover:[background-position:200%_0,0_0]" />
        </button>
      </div>
    </div>
  );
}
