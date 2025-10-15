'use client';

import { Product } from '@/lib/types';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CategorySectionProps {
  title: string;
  products: Product[];
  category: string;
}

export function CategorySection({ title, products, category }: CategorySectionProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2>{title}</h2>
          <Button variant="ghost" asChild className="gap-2">
            <Link to={`/products?category=${category}`}>
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
