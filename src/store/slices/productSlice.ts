import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  inStock: boolean;
  stockQuantity: number;
  tags: string[];
}

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  searchQuery: string;
  selectedCategory: string;
  selectedBrand: string;
  sortBy: string;
  priceRange: [number, number];
}

const initialState: ProductState = {
  products: [],
  filteredProducts: [],
  loading: false,
  searchQuery: '',
  selectedCategory: '',
  selectedBrand: '',
  sortBy: 'featured',
  priceRange: [0, 1000],
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
      state.filteredProducts = action.payload;
      state.loading = false;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      productSlice.caseReducers.filterProducts(state);
    },
    
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      productSlice.caseReducers.filterProducts(state);
    },
    
    setSelectedBrand: (state, action: PayloadAction<string>) => {
      state.selectedBrand = action.payload;
      productSlice.caseReducers.filterProducts(state);
    },
    
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
      productSlice.caseReducers.filterProducts(state);
    },
    
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
      productSlice.caseReducers.filterProducts(state);
    },
    
    filterProducts: (state) => {
      let filtered = [...state.products];
      
      // Search filter
      if (state.searchQuery) {
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          product.tags.some(tag => tag.toLowerCase().includes(state.searchQuery.toLowerCase()))
        );
      }
      
      // Category filter
      if (state.selectedCategory) {
        filtered = filtered.filter(product => product.category === state.selectedCategory);
      }
      
      // Brand filter
      if (state.selectedBrand) {
        filtered = filtered.filter(product => product.brand.toLowerCase() === state.selectedBrand.toLowerCase());
      }
      
      // Price filter
      filtered = filtered.filter(product => 
        product.price >= state.priceRange[0] && product.price <= state.priceRange[1]
      );
      
      // Sort products
      switch (state.sortBy) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          filtered.sort((a, b) => b.id - a.id);
          break;
        default:
          // Featured - keep original order
          break;
      }
      
      state.filteredProducts = filtered;
    },
    
    clearFilters: (state) => {
      state.searchQuery = '';
      state.selectedCategory = '';
      state.selectedBrand = '';
      state.sortBy = 'featured';
      state.priceRange = [0, 1000];
      state.filteredProducts = state.products;
    },
  },
});

export const {
  setProducts,
  setLoading,
  setSearchQuery,
  setSelectedCategory,
  setSelectedBrand,
  setSortBy,
  setPriceRange,
  filterProducts,
  clearFilters,
} = productSlice.actions;

export default productSlice.reducer;