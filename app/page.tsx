import { VisualCanvas } from '@/components/workspace/VisualCanvas';
import { CatalogPanel } from '@/components/catalog/CatalogPanel';
import { CheckoutSummary } from '@/components/checkout/CheckoutSummary';
import { Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-white">monis.rent</span>
          </div>
          <div className="text-sm text-slate-400 font-medium px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
            Workspace Designer
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col gap-4">
          
          {/* Top Row: Visual Preview */}
          <div className="w-full flex flex-col h-[35vh] min-h-[250px]">
            <VisualCanvas />
          </div>

          {/* Bottom Row: Controls & Summary */}
          <div className="w-full flex flex-col md:flex-row gap-6">
            <div className="flex-1 min-w-[280px]">
              <CatalogPanel />
            </div>
            <div className="w-full md:w-[350px] shrink-0">
              <CheckoutSummary />
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
