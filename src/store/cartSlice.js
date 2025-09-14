import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  total: 0,
  lastAddedItemName: ''
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find(p => p.id === item.id);
      
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.items.push({ ...item, qty: 1 });
      }
      
      state.total = state.items.reduce((sum, i) => sum + i.qty, 0);
      state.lastAddedItemName = item.name || 'Item';
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(p => p.id === id);
      
      if (existingItem) {
        if (existingItem.qty > 1) {
          existingItem.qty -= 1;
        } else {
          state.items = state.items.filter(p => p.id !== id);
        }
      }
      
      state.total = state.items.reduce((sum, i) => sum + i.qty, 0);
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.lastAddedItemName = '';
    },
    clearLastAddedItem: (state) => {
      state.lastAddedItemName = '';
    }
  }
});

export const { addToCart, removeFromCart, clearCart, clearLastAddedItem } = cartSlice.actions;
export default cartSlice.reducer;
