import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  mobileMenuOpen: boolean;
  filterSidebarOpen: boolean;
  currentPage: number;
  itemsPerPage: number;
}

const initialState: UiState = {
  mobileMenuOpen: false,
  filterSidebarOpen: false,
  currentPage: 1,
  itemsPerPage: 9,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    
    closeMobileMenu: (state) => {
      state.mobileMenuOpen = false;
    },
    
    toggleFilterSidebar: (state) => {
      state.filterSidebarOpen = !state.filterSidebarOpen;
    },
    
    closeFilterSidebar: (state) => {
      state.filterSidebarOpen = false;
    },
    
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  toggleFilterSidebar,
  closeFilterSidebar,
  setCurrentPage,
} = uiSlice.actions;

export default uiSlice.reducer;