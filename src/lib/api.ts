import axios, { AxiosError } from 'axios';
import type { 
  LoginRequest, 
  LoginResponse, 
  PaginatedParams, 
  ApiResponse, 
  Product, 
  Category, 
  ProductListResponse, 
  ApiError,
  CategoryWithProducts 
} from '../types/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    if (error.response) {
      // Handle 401 Unauthorized - redirect to login
      if (error.response.status === 401) {
        localStorage.removeItem('auth_token');
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Helper to extract data from various API response shapes.
 * Handles: { data: T } or just T (raw array/object)
 */
const extractData = <T>(response: any): T => {
  return response.data?.data !== undefined ? response.data.data : response.data;
};

// Auth API
export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', credentials);
    return extractData<LoginResponse>(response);
  },
};

// Products API
export const productsApi = {
  getProducts: async (params?: PaginatedParams): Promise<ProductListResponse> => {
    const response = await apiClient.get<ApiResponse<ProductListResponse>>('/products', { params });
    return extractData<ProductListResponse>(response);
  },

  getProductById: async (id: string): Promise<Product> => {
    const response = await apiClient.get<ApiResponse<Product>>(`/products/${id}`);
    return extractData<Product>(response);
  },
};

// Categories API
export const categoriesApi = {
  getCategories: async (): Promise<Category[]> => {
    const response = await apiClient.get<ApiResponse<Category[]>>('/categories');
    return extractData<Category[]>(response);
  },

  getCategoryById: async (id: string): Promise<CategoryWithProducts> => {
    const response = await apiClient.get<ApiResponse<CategoryWithProducts>>(`/categories/${id}`);
    return extractData<CategoryWithProducts>(response);
  },
};

export default apiClient;