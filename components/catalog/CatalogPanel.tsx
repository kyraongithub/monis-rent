'use client';

import { useState } from 'react';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { inventory, Category, WorkspaceItem } from '@/lib/data';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tabs: { id: Category; label: string }[] = [
  { id: 'desk', label: 'Desks' },
  { id: 'chair', label: 'Chairs' },
  { id: 'accessory', label: 'Accessories' },
];

export function CatalogPanel() {
  const [activeTab, setActiveTab] = useState<Category>('desk');
  const { selectedDesk, selectedChair, accessories, setDesk, setChair, toggleAccessory } = useWorkspaceStore();

  const activeItems = inventory.filter((item) => item.category === activeTab);

  const isSelected = (item: WorkspaceItem) => {
    if (item.category === 'desk') return selectedDesk?.id === item.id;
    if (item.category === 'chair') return selectedChair?.id === item.id;
    return accessories.some((acc) => acc.id === item.id);
  };

  const handleSelect = (item: WorkspaceItem) => {
    if (item.category === 'desk') setDesk(item);
    else if (item.category === 'chair') setChair(item);
    else toggleAccessory(item);
  };

  return (
    <div className="w-full flex flex-col h-full bg-slate-950 rounded-2xl border border-slate-800 p-4 shadow-xl">
      {/* Tabs */}
      <div className="flex space-x-2 bg-slate-900 p-1 rounded-xl mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'relative flex-1 py-1.5 text-sm font-medium rounded-lg transition-colors outline-none',
              activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            )}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-slate-800 rounded-lg"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Item Grid */}
      <div className="flex-1 overflow-y-auto pr-2 pb-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        <div className="grid grid-cols-2 gap-3">
          {activeItems.map((item) => {
            const selected = isSelected(item);
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item)}
                className={cn(
                  'group relative flex flex-col items-start p-3 rounded-xl border text-left transition-all duration-300 outline-none',
                  selected
                    ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-800'
                )}
              >
                <div className="w-full flex justify-between items-start mb-3">
                  <div className={cn("w-10 h-10 rounded-lg", item.color)} />
                  {selected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-indigo-500 rounded-full p-1 text-white"
                    >
                      <Check className="w-3 h-3" />
                    </motion.div>
                  )}
                </div>
                
                <h3 className="font-medium text-slate-200 text-sm mb-0.5">{item.name}</h3>
                <p className="text-xs text-slate-400">${item.pricePerMonth} / mo</p>
                
                {/* Active glow effect on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:to-indigo-500/5 transition-colors pointer-events-none" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
