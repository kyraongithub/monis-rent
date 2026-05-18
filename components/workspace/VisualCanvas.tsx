'use client';

import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Monitor, MonitorPlay, Sofa, Coffee, Sprout, Briefcase, Box } from 'lucide-react';
import { WorkspaceItem } from '@/lib/data';

// Helper to get an icon based on item name/category
const getItemIcon = (item: WorkspaceItem) => {
  if (item.category === 'desk') return <Box className="w-1/2 h-1/2 opacity-20" />;
  if (item.category === 'chair') return <Sofa className="w-1/2 h-1/2 opacity-20" />;
  if (item.name.toLowerCase().includes('monitor')) return <Monitor className="w-1/2 h-1/2 opacity-20" />;
  if (item.name.toLowerCase().includes('plant')) return <Sprout className="w-1/2 h-1/2 opacity-20" />;
  if (item.name.toLowerCase().includes('coffee')) return <Coffee className="w-1/2 h-1/2 opacity-20" />;
  return <Briefcase className="w-1/2 h-1/2 opacity-20" />;
};

export function VisualCanvas() {
  const { selectedDesk, selectedChair, accessories } = useWorkspaceStore();

  const allItems = [
    selectedDesk,
    selectedChair,
    ...accessories,
  ].filter((item): item is WorkspaceItem => item !== null);

  return (
    <div className="relative w-full h-full min-h-[250px] bg-slate-900 overflow-hidden flex items-center justify-center rounded-2xl border border-slate-800 shadow-2xl">
      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Render Workspace Items */}
      <div className="relative w-full max-w-3xl h-full mx-auto">
        <AnimatePresence>
          {allItems.map((item) => (
            <motion.div
              key={item.id}
              layoutId={item.category === 'accessory' ? item.id : item.category} // Helps with smooth swapping of same category for desks/chairs
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className={cn(
                'absolute flex items-center justify-center rounded-xl shadow-lg border border-white/10 backdrop-blur-sm',
                item.position,
                item.color
              )}
              style={{ zIndex: item.zIndex }}
            >
              {getItemIcon(item)}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {/* Floor / Ground Line */}
      <div className="absolute bottom-10 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-slate-500 to-transparent opacity-30" />
    </div>
  );
}
