export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'petiscos' | 'snacks' | 'entradas';
  isDishOfTheDay?: boolean;
  daysAvailable?: number[]; // Days of week (0 = Sunday, 1 = Monday, etc.)
  image: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export interface RestaurantInfo {
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: {
    [key: string]: {
      open: string;
      close: string;
      closed?: boolean;
    };
  };
}
