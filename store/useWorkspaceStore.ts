import { create } from 'zustand';
import { WorkspaceItem, inventory } from '@/lib/data';

interface WorkspaceState {
  selectedDesk: WorkspaceItem | null;
  selectedChair: WorkspaceItem | null;
  accessories: WorkspaceItem[];
  setDesk: (desk: WorkspaceItem) => void;
  setChair: (chair: WorkspaceItem) => void;
  toggleAccessory: (accessory: WorkspaceItem) => void;
  getTotalPrice: () => number;
}

const defaultDesk = inventory.find((item) => item.category === 'desk') || null;
const defaultChair = inventory.find((item) => item.category === 'chair') || null;

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  selectedDesk: defaultDesk,
  selectedChair: defaultChair,
  accessories: [],
  setDesk: (desk) => set({ selectedDesk: desk }),
  setChair: (chair) => set({ selectedChair: chair }),
  toggleAccessory: (accessory) =>
    set((state) => {
      const exists = state.accessories.find((item) => item.id === accessory.id);
      if (exists) {
        return {
          accessories: state.accessories.filter((item) => item.id !== accessory.id),
        };
      }
      return {
        accessories: [...state.accessories, accessory],
      };
    }),
  getTotalPrice: () => {
    const { selectedDesk, selectedChair, accessories } = get();
    let total = 0;
    if (selectedDesk) total += selectedDesk.pricePerMonth;
    if (selectedChair) total += selectedChair.pricePerMonth;
    total += accessories.reduce((sum, item) => sum + item.pricePerMonth, 0);
    return total;
  },
}));
