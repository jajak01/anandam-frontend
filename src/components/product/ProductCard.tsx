import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import type { Product } from '../../types/api';
import { formatPrice } from '../../lib/utils';
import { Button } from '../ui/button';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const addToCart = useCartStore((s) => s.addToCart);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    onAddToCart?.();
  };

  const imageUrl =
    product.images?.[0]?.image_url || '';

  const categoryName =
    product.category?.name || 'Uncategorized';

  const price =
    product.final_price ??
    product.normal_price ??
    0;

  return (
    <div className="glass-card overflow-hidden rounded-2xl border border-white/5">
      {/* IMAGE */}
      <div className="aspect-square bg-white/5 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name || 'product'}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/30">
            <ShoppingBag size={48} />
          </div>
        )}
      </div>

      {/* BODY */}
      <div className="p-4 space-y-2">
        <div className="text-xs text-primary/70">
          {categoryName}
        </div>

        <div className="text-white font-semibold line-clamp-2">
          {product.name || 'Unnamed Product'}
        </div>

        <div className="text-lg font-bold text-white">
          {formatPrice(price)}
        </div>

        <Button
          className="w-full"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
