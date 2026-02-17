import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Star, Truck, Shield } from 'lucide-react';
import { productsApi, categoriesApi, type Product, type Category } from '../lib/api';
import { useCartStore } from '../stores/cartStore';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { cn } from '../lib/utils';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const [productData, categoryData] = await Promise.all([
        productsApi.getProductById(id!),
        categoriesApi.getCategories(),
      ]);
      setProduct(productData);
      setCategory(categoryData.find((c) => c.id === productData.category_id) || null);
    } catch (error) {
      console.error('Failed to fetch product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity });
      navigate('/cart');
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-white/60">Loading...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Product not found</h2>
          <Button variant="outline" className="glass-button" onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const discountPercentage = product.discount_price
    ? Math.round(((product.normal_price - product.discount_price) / product.normal_price) * 100)
    : 0;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-3">
            <ArrowLeft className="h-6 w-6 text-white" />
            <h1 className="text-xl font-bold text-white">Back to Products</h1>
          </Link>
          <ShoppingBag className="h-6 w-6 text-primary" />
        </div>
      </header>

      {/* Product Detail */}
      <div className="container mx-auto px-4 py-8">
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden rounded-2xl bg-white/5">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0].image_url}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-white/30">
                    <ShoppingBag className="h-24 w-24" />
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category */}
              {category && (
                <div>
                  <Badge variant="secondary" className="bg-white/10">
                    {category.name}
                  </Badge>
                </div>
              )}

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-white">{product.name}</h1>

              {/* Price Section */}
              <div className="space-y-2">
                {product.discount_price && product.discount_price > 0 ? (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl font-bold text-primary">
                        {formatPrice(product.final_price)}
                      </span>
                      <span className="text-xl text-white/40 line-through">
                        {formatPrice(product.normal_price)}
                      </span>
                    </div>
                    <Badge variant="destructive" className="text-sm">
                      {discountPercentage}% OFF
                    </Badge>
                    <p className="text-green-400">Save {formatPrice(product.discount_price)}</p>
                  </>
                ) : (
                  <span className="text-4xl font-bold text-white">
                    {formatPrice(product.normal_price)}
                  </span>
                )}
              </div>

              {/* Description */}
              {product.description && (
                <div className="border-t border-b border-white/10 py-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
                  <p className="text-white/70 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Stock Info */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-white/70">
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <Card className="p-4 text-center">
                  <Truck className="mx-auto h-8 w-8 text-primary mb-2" />
                  <p className="text-sm text-white/70">Free Shipping</p>
                </Card>
                <Card className="p-4 text-center">
                  <Shield className="mx-auto h-8 w-8 text-primary mb-2" />
                  <p className="text-sm text-white/70">Secure Payment</p>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-6">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-white/90">Quantity:</label>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="glass-button h-10 w-10"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </Button>
                    <Input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 text-center"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="glass-button h-10 w-10"
                      onClick={() => setQuantity((q) => q + 1)}
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </Button>
                  </div>
                </div>

                <Button
                  className="w-full glass-button text-lg py-6"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Images */}
        {product.images && product.images.length > 1 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-white mb-4">More Photos</h2>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className="aspect-square overflow-hidden rounded-xl bg-white/5 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <img
                    src={image.image_url}
                    alt={`${product.name} - Image ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
