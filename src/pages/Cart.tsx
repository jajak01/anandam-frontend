import React from 'react';
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCartStore } from '../stores/cartStore';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { cn } from '../lib/utils';

const Cart = () => {
  const navigate = useNavigate();
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
  } = useCartStore();

  const handleCheckout = () => {
    // Here you would implement checkout logic
    alert('Checkout functionality coming soon!');
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-24 w-24 text-white/30 mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
          <p className="text-white/60 mb-8">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Button
            variant="outline"
            className="glass-button text-lg px-8"
            onClick={handleContinueShopping}
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Continue Shopping</span>
          </button>
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold text-white">Shopping Cart</h1>
            {getCartCount() > 0 && (
              <Badge variant="secondary" className="bg-white/10">
                {getCartCount()}
              </Badge>
            )}
          </div>
        </div>
      </header>

      {/* Cart Items */}
      <div className="container mx-auto px-4 py-8">
        <div className="glass-card rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Your Items ({items.length})</h2>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="glass-card p-6"
              >
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-xl bg-white/5">
                    {item.images && item.images.length > 0 ? (
                      <img
                        src={item.images[0].image_url}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-white/30">
                        <ShoppingBag className="h-8 w-8" />
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">
                      {item.name}
                    </h3>
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-primary">
                        {item.final_price.toLocaleString()}
                      </span>
                      {item.discount_price && item.discount_price > 0 && (
                        <span className="ml-2 text-sm text-white/40 line-through">
                          {item.normal_price.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 rounded-lg bg-white/5 p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="rounded-md p-2 text-white hover:bg-white/10 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              item.id,
                              Math.max(1, parseInt(e.target.value) || 1)
                            )
                          }
                          className="w-16 text-center bg-transparent border-0"
                        />
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="rounded-md p-2 text-white hover:bg-white/10 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex-shrink-0 text-red-400 hover:text-red-300 transition-colors"
                  >
                    <Trash2 className="h-6 w-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="mt-8 glass-card rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-white/70">
              <span>Subtotal</span>
              <span>{getCartTotal()}</span>
            </div>
            <div className="flex justify-between text-white/70">
              <span>Shipping</span>
              <span className="text-green-400">Free</span>
            </div>
            <div className="flex justify-between text-white/70">
              <span>Tax</span>
              <span>0%</span>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between text-xl font-bold text-white">
                <span>Total</span>
                <span className="text-primary">{getCartTotal()}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              className="w-full glass-button text-lg py-6"
              size="lg"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>
            <Button
              variant="outline"
              className="w-full border-white/20 text-white hover:bg-white/10"
              onClick={clearCart}
            >
              Clear Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
