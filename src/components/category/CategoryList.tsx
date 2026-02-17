import React from 'react';
import type { Category } from '../../types/api';
import { cn } from '../../lib/utils';
import { ShoppingBag } from 'lucide-react';
import { Badge } from '../ui/badge';

interface CategoryListProps {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

const CategoryList = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryListProps) => {
  return (
    <div className="space-y-2">
      {/* All Products */}
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          'flex w-full items-center justify-between rounded-xl p-4 text-left transition-all duration-300',
          selectedCategory === null
            ? 'glass-button text-white'
            : 'text-white/60 hover:text-white hover:bg-white/5'
        )}
      >
        <div className="flex items-center gap-3">
          <ShoppingBag className="h-5 w-5" />
          <span className="font-medium">All Products</span>
        </div>
        {categories.length > 0 && (
          <Badge variant="secondary" className="bg-white/10">
            {categories.reduce((sum, cat) => sum + cat.total_products, 0)}
          </Badge>
        )}
      </button>

      {/* Category Items */}
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          className={cn(
            'flex w-full items-center justify-between rounded-xl p-4 text-left transition-all duration-300',
            selectedCategory === category.id
              ? 'glass-button text-white'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          )}
        >
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5" />
            <span className="font-medium">{category.name}</span>
          </div>
          <Badge variant="secondary" className="bg-white/10">
            {category.total_products}
          </Badge>
        </button>
      ))}
    </div>
  );
};

export default CategoryList;
