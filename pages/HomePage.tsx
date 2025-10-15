'use client';

import { Hero } from '../components/Hero';
import { CategorySection } from '../components/CategorySection';
import { useStore } from '../lib/store';

export function HomePage() {
  const products = useStore(state => state.products);

  const phones = products.filter(p => p.category === 'phones').slice(0, 4);
  const laptops = products.filter(p => p.category === 'laptops').slice(0, 4);
  const accessories = products.filter(p => p.category === 'accessories').slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      
      <CategorySection 
        title="Latest Phones" 
        products={phones} 
        category="phones" 
      />

      <div className="bg-muted/40">
        <CategorySection 
          title="Premium Laptops" 
          products={laptops} 
          category="laptops" 
        />
      </div>

      <CategorySection 
        title="Top Accessories" 
        products={accessories} 
        category="accessories" 
      />
    </div>
  );
}
