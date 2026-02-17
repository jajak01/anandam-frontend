// API Types matching the backend DTOs

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  expires_in: number;
}

export interface Category {
  id: string;
  name: string;
  code: string;
  total_products: number;
  created_at?: string;
  updated_at?: string;
}

export interface CategoryWithProducts extends Category {
  products: ProductSimple[];
}

export interface ProductImage {
  id: string;
  image_url: string;
  product?: ProductSimple;
}

export interface ProductSimple {
  id: string;
  product_id: string;
  name: string;
  normal_price: number;
  discount_price?: number;
  final_price: number;
}

export interface Product extends ProductSimple {
  sku_id: string;
  category_id: string;
  category: Category;
  description?: string;
  stock: number;
  sku_seller?: string;
  warranty?: string;
  url_tiktok?: string;
  url_tokped?: string;
  is_active: boolean;
  is_popular: boolean;
  images: ProductImage[];
  created_at?: string;
  updated_at?: string;
}

export interface ProductListResponse {
  data: Product[];
  total: number;
  page: number;
  last_page: number;
}

export interface PaginatedParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sort?: 'price_asc' | 'price_desc' | 'created_at';
  is_popular?: boolean;
  is_active?: boolean;
  min_price?: number;
  max_price?: number;
}

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data?: T;
}

export interface ApiError {
  statusCode: number;
  message: string;
}
