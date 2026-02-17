import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { categoriesApi, productsApi, type Category, type Product } from '../lib/api';
import { useCartStore } from '../stores/cartStore';
import { useAuth } from '../contexts/AuthContext';
import ProductCard from '../components/product/ProductCard';
import CategoryList from '../components/category/CategoryList';
import CartModal from '../components/cart/CartModal';
import CartIcon from '../components/cart/CartIcon';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { cn } from '../lib/utils';

const Products = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('default');
  const [priceRange, setPriceRange] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { isAuthenticated } = useAuth();

  const openCart = useCartStore((state) => state.toggleCart);

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [selectedCategory, sortOption, priceRange]);

  const fetchCategories = async () => {
    try {
      const data = await categoriesApi.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: 1,
        limit: 12,
        is_active: true,
      };

      if (selectedCategory) {
        params.category = selectedCategory;
      }

      if (sortOption === 'price_asc') {
        params.sort = 'price_asc';
      } else if (sortOption === 'price_desc') {
        params.sort = 'price_desc';
      }

      if (priceRange === 'low') {
        params.min_price = '0';
      } else if (priceRange === 'high') {
        params.max_price = '5000000';
      }

      if (minPrice) params.min_price = minPrice;
      if (maxPrice) params.max_price = maxPrice;

      const data = await productsApi.getProducts(params);
      setProducts(data.data);
      setFilteredProducts(data.data);
      setTotalPages(data.last_page);
      setPage(1);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Apply search filter
    const filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesSearch;
    });

    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts();
  };

  const handlePriceChange = (range: 'all' | 'low' | 'medium' | 'high') => {
    setPriceRange(range);
    setPage(1);
  };

  const handlePriceRangeSubmit = () => {
    setPage(1);
    fetchProducts();
  };

  const handleProductClick = () => {
    openCart();
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-white">Products</h1>
          </div>
          <CartIcon />
        </div>
      </header>

      {/* Search and Filters */}
      <section className="container mx-auto px-4 py-8">
        <div className="glass-card rounded-2xl p-6">
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </form>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Category Filter */}
            <div className="flex-1">
              <label className="text-sm font-medium text-white/90 mb-2 block">
                Category
              </label>
              <Select
                value={selectedCategory || 'all'}
                onValueChange={(value) =>
                  setSelectedCategory(value === 'all' ? null : value)
                }
              >
                <SelectTrigger className="glass-input">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Filter */}
            <div className="flex-1">
              <label className="text-sm font-medium text-white/90 mb-2 block">
                Price Range
              </label>
              <div className="flex gap-2">
                <Select
                  value={priceRange}
                  onValueChange={(value) => handlePriceChange(value as any)}
                >
                  <SelectTrigger className="glass-input flex-1">
                    <SelectValue placeholder="All Prices" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="low">Under 500K</SelectItem>
                    <SelectItem value="medium">500K - 2M</SelectItem>
                    <SelectItem value="high">Above 2M</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  type="button"
                  variant="outline"
                  className="glass-button"
                  onClick={handlePriceRangeSubmit}
                >
                  Apply
                </Button>
              </div>
            </div>

            {/* Sort */}
            <div className="flex-1">
              <label className="text-sm font-medium text-white/90 mb-2 block">
                Sort By
              </label>
              <Select value={sortOption} onValueChange={setSortOption}>
                <SelectTrigger className="glass-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Products
            </h3>
            <p className="text-white/60">
              {loading
                ? 'Loading...'
                : `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} found`}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
              <div
                key={i}
                className="glass-card p-4 animate-pulse"
              >
                <div className="aspect-square bg-white/5 rounded-xl mb-4" />
                <div className="h-4 bg-white/5 rounded mb-2" />
                <div className="h-4 bg-white/5 rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Search className="mx-auto h-16 w-16 text-white/30 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              No products found
            </h3>
            <p className="text-white/60">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleProductClick}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  className="glass-button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="text-white/70">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  className="glass-button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Cart Modal */}
      <CartModal />
    </div>
  );
};

export default Products;
