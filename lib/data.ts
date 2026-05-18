export type Category =
  | 'desk'
  | 'chair'
  | 'accessory'
  | 'extra';

export interface WorkspaceItem {
  id: string;
  name: string;
  category: Category;
  pricePerMonth: number;

  // fallback styling
  color: string;

  // visual layering
  zIndex: number;

  // positioning inside visual canvas
  position?: string;
}

export const inventory: WorkspaceItem[] = [
  {
    id: 'desk-1',
    name: 'Standing Desk Pro',
    category: 'desk',
    pricePerMonth: 45,
    color: 'bg-amber-700',
    zIndex: 10,
    position: 'bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-32',
  },
  {
    id: 'desk-2',
    name: 'Minimalist Wood Desk',
    category: 'desk',
    pricePerMonth: 30,
    color: 'bg-orange-200',
    zIndex: 10,
    position: 'bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-28',
  },
  {
    id: 'chair-1',
    name: 'Ergo Chair X',
    category: 'chair',
    pricePerMonth: 25,
    color: 'bg-slate-800',
    zIndex: 20,
    position: 'bottom-5 left-1/2 -translate-x-1/2 w-20 h-40',
  },
  {
    id: 'chair-2',
    name: 'Cozy Lounge Chair',
    category: 'chair',
    pricePerMonth: 20,
    color: 'bg-blue-400',
    zIndex: 20,
    position: 'bottom-5 left-1/2 -translate-x-1/2 w-24 h-32',
  },
  {
    id: 'acc-1',
    name: 'Ultrawide Monitor',
    category: 'accessory',
    pricePerMonth: 35,
    color: 'bg-gray-900',
    zIndex: 15,
    position: 'bottom-40 left-1/2 -translate-x-1/2 w-48 h-24',
  },
  {
    id: 'acc-2',
    name: 'Desk Plant',
    category: 'accessory',
    pricePerMonth: 5,
    color: 'bg-green-500',
    zIndex: 15,
    position: 'bottom-32 left-1/4 w-12 h-16',
  },
  {
    id: 'acc-3',
    name: 'Coffee Maker',
    category: 'accessory',
    pricePerMonth: 15,
    color: 'bg-stone-700',
    zIndex: 15,
    position: 'bottom-32 right-1/4 w-16 h-20',
  },
];
