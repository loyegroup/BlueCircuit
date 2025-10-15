import { Product } from '@/lib/types';

export const mockProducts: Product[] = [
  // Phones
  {
    id: '1',
    name: 'iPhone 15 Pro',
    price: 999,
    category: 'phones',
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1675953935267-e039f13ddd79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzYwNDI1NzY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 25,
    description: 'Latest iPhone with A17 Pro chip',
    featured: true
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1199,
    category: 'phones',
    brand: 'Samsung',
    image: 'https://images.unsplash.com/photo-1675953935267-e039f13ddd79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzYwNDI1NzY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 30,
    description: 'Premium Android flagship',
    featured: true
  },
  {
    id: '3',
    name: 'Google Pixel 8 Pro',
    price: 899,
    category: 'phones',
    brand: 'Google',
    image: 'https://images.unsplash.com/photo-1675953935267-e039f13ddd79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzYwNDI1NzY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 20,
    description: 'Best Android camera',
  },
  {
    id: '4',
    name: 'OnePlus 12',
    price: 799,
    category: 'phones',
    brand: 'OnePlus',
    image: 'https://images.unsplash.com/photo-1675953935267-e039f13ddd79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzYwNDI1NzY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 15,
    description: 'Flagship killer',
  },
  
  // Laptops
  {
    id: '5',
    name: 'MacBook Pro 16"',
    price: 2499,
    category: 'laptops',
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1629491697442-7d67fc25d897?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBtYWNib29rfGVufDF8fHx8MTc2MDUxNDIwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 12,
    description: 'M3 Max chip powerhouse',
    featured: true
  },
  {
    id: '6',
    name: 'Dell XPS 15',
    price: 1899,
    category: 'laptops',
    brand: 'Dell',
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjA0OTI2Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 18,
    description: 'Premium Windows laptop',
  },
  {
    id: '7',
    name: 'HP Spectre x360',
    price: 1599,
    category: 'laptops',
    brand: 'HP',
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjA0OTI2Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 14,
    description: '2-in-1 convertible laptop',
  },
  {
    id: '8',
    name: 'Lenovo ThinkPad X1',
    price: 1799,
    category: 'laptops',
    brand: 'Lenovo',
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjA0OTI2Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 10,
    description: 'Business-grade performance',
  },

  // Accessories
  {
    id: '9',
    name: 'AirPods Pro 2',
    price: 249,
    category: 'accessories',
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHN8ZW58MXx8fHwxNzYwNDg1MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 40,
    description: 'Active noise cancellation',
    featured: true
  },
  {
    id: '10',
    name: 'Sony WH-1000XM5',
    price: 399,
    category: 'accessories',
    brand: 'Sony',
    image: 'https://images.unsplash.com/photo-1691256291309-a4682ed0e4fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGFjY2Vzc29yaWVzJTIwaGVhZHBob25lc3xlbnwxfHx8fDE3NjA1MTQyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 35,
    description: 'Premium headphones',
  },
  {
    id: '11',
    name: 'Phone Case - MagSafe',
    price: 49,
    category: 'accessories',
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1535157412991-2ef801c1748b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMGNhc2V8ZW58MXx8fHwxNzYwNTEzNjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 100,
    description: 'Silicone case with MagSafe',
  },
  {
    id: '12',
    name: 'Wireless Charger',
    price: 39,
    category: 'accessories',
    brand: 'Anker',
    image: 'https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHN8ZW58MXx8fHwxNzYwNDg1MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 50,
    description: 'Fast wireless charging',
  }
];
