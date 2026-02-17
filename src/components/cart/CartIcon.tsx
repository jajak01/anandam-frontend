import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useCartStore } from '../../stores/cartStore';
import { cn } from '../../lib/utils';

const CartIcon = () => {
  const { isOpen, toggleCart, getCartCount } = useCartStore();

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(
        'relative h-11 w-11 rounded-xl text-white hover:bg-white/10',
        isOpen && 'glass-button'
      )}
      onClick={toggleCart}
    >
      <ShoppingBag className="h-5 w-5" />

      {getCartCount() > 0 && (
        <Badge
          variant="secondary"
          className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
        >
          {getCartCount()}
        </Badge>
      )}
    </Button>
  );
};

export default CartIcon;
