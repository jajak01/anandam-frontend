import React, { useState, useEffect, useCallback } from 'react';
import { ShoppingBag } from 'lucide-react';
import { categoriesApi, productsApi } from '../lib/api';
import type { Category, Product, PaginatedParams } from '../types/api';
import { useCartStore } from '../stores/cartStore';
import ProductCard from '../components/product/ProductCard';
import CategoryList from '../components/category/CategoryList';
import CartModal from '../components/cart/CartModal';
import CartIcon from '../components/cart/CartIcon';
import { Button } from '../components/ui/button';

const Home = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const openCart = useCartStore((state) => state.toggleCart);

  // ---------- Fetch Categories (once) ----------
  const fetchCategories = useCallback(async () => {
    try {
      const data = await categoriesApi.getCategories();
      setCategories(data);
    } catch (err) {
      console.error('Fetch categories failed:', err);
      setCategories([]);
    }
  }, []);

  // ---------- Fetch Products (on filter change) ----------
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const params: PaginatedParams = {
        page: 1,
        limit: 100,
        is_active: true,
        ...(selectedCategory && { category: selectedCategory }),
      };

    const result = await productsApi.getProducts(params);

    if (!Array.isArray(result)) {
      console.warn('Unexpected product payload:', result);
      setProducts([]);
      return;
    }

    setProducts(result);

    } catch (err) {
      console.error('Fetch products failed:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleProductClick = () => {
    openCart();
  };

  // ---------- UI ----------
  return (
    <div
      className="min-h-screen pb-20 bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('/bg.png')" }}
    >
      {/* Header */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <ShoppingBag className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Anandamid
            </h1>
          </div>
          <CartIcon />
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-12">
        <div className="glass-card rounded-3xl p-8 md:p-16 text-center border border-white/5">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Welcome to <span className="text-primary">Anandamid</span>
          </h2>

          <p className="text-lg text-white/60 mb-8 max-w-2xl mx-auto">
            Discover curated products and limited deals.
          </p>

          <Button
            className="glass-button text-lg px-10 py-6 rounded-full"
            onClick={() =>
              document
                .getElementById('shop-section')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Shop Now
          </Button>
        </div>
      </section>

      {/* Shop */}
      <section id="shop-section" className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-72">
            <div className="glass-card p-6 sticky top-24 rounded-2xl border border-white/5">
              <h3 className="text-xl font-semibold text-white mb-6">
                Categories
              </h3>

              <CategoryList
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">

            {/* Header */}
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-white mb-2">
                {selectedCategory
                  ? categories.find(c => c.id === selectedCategory)?.name
                  : 'Featured Products'}
              </h3>

              <p className="text-white/40">
                {loading
                  ? 'Loading…'
                  : `${products.length} product${products.length !== 1 ? 's' : ''}`}
              </p>
            </div>

            {/* Loading Skeleton */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="glass-card p-4 animate-pulse rounded-2xl">
                    <div className="aspect-square bg-white/5 rounded-xl mb-4" />
                    <div className="h-5 bg-white/5 rounded mb-3 w-3/4" />
                    <div className="h-4 bg-white/5 rounded w-1/2" />
                  </div>
                ))}
              </div>
            )}

            {/* Empty */}
            {!loading && products.length === 0 && (
              <div className="glass-card rounded-3xl p-20 text-center border border-dashed border-white/10">
                <p className="text-white/40 text-xl">
                  No products found
                </p>
                <Button
                  variant="link"
                  className="text-primary mt-4"
                  onClick={() => setSelectedCategory(null)}
                >
                  Clear Filter
                </Button>
              </div>
            )}

            {/* Grid */}
            {!loading && products.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleProductClick}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <CartModal />
    </div>
  );
};

export default Home;
