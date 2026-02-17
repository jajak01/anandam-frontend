import React from 'react';
import { X, Trash2, ShoppingBag, Minus, Plus } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

const CartModal = () => {
  const { 
    items, 
    isOpen, 
    toggleCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal, 
    getCartCount 
  } = useCartStore();

  // SAFETY GUARD: This prevents the modal and its backdrop 
  // from rendering when the store says it should be closed.
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay: Clicking this will close the cart */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={toggleCart}
      />

      {/* Modal Sidebar */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-[#1a1a2e]/95 shadow-2xl backdrop-blur-xl border-l border-white/10 flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold text-white">Shopping Cart</h2>
            {getCartCount() > 0 && (
              <Badge variant="secondary" className="ml-2 bg-primary/20 text-primary border-0">
                {getCartCount()}
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-white hover:bg-white/10 rounded-full"
            onClick={toggleCart}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Cart Content Area */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center px-6">
              <div className="p-6 bg-white/5 rounded-full mb-4">
                <ShoppingBag className="h-12 w-12 text-white/20" />
              </div>
              <h3 className="text-lg font-semibold text-white">Your cart is empty</h3>
              <p className="mt-2 text-sm text-white/50 max-w-[200px]">
                Add some amazing products to get started!
              </p>
              <Button
                className="mt-8 glass-button px-8"
                onClick={toggleCart}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="glass-card p-4 space-y-3 border border-white/5 rounded-2xl"
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-white/5 border border-white/10">
                      {item.images && item.images.length > 0 ? (
                        <img
                          src={item.images[0].image_url}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-white/20">
                          <ShoppingBag className="h-6 w-6" />
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-white line-clamp-1 mb-1">
                        {item.name}
                      </h3>
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-lg font-bold text-primary">
                          {Number(item.final_price).toLocaleString()}
                        </span>
                      </div>

                      {/* Quantity and Actions Row */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1 border border-white/5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-white/60 hover:text-white hover:bg-white/10 rounded-md transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Totals and Checkout */}
        {items.length > 0 && (
          <div className="border-t border-white/10 p-6 bg-black/20 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-white/50">
                <span>Subtotal</span>
                <span>{getCartTotal().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-white/50">
                <span>Shipping</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-white pt-2">
                <span>Total</span>
                <span className="text-primary">{getCartTotal().toLocaleString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <Button className="w-full glass-button py-6 text-lg font-bold">
                Checkout
              </Button>
              <Button
                variant="ghost"
                className="w-full text-white/40 hover:text-red-400 hover:bg-transparent"
                onClick={clearCart}
              >
                Clear Cart
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;