import { createSlice } from '@reduxjs/toolkit';

// Prices are whole US dollars. Quantities live only in the cart.
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload: plant }) {
      const line = state.items.find(item => item.id === plant.id);
      if (line) {
        line.quantity += 1;
      } else {
        state.items.push({ id: plant.id, price: plant.price, quantity: 1 });
      }
    },
    removeItem(state, { payload: id }) {
      state.items = state.items.filter(item => item.id !== id);
    },
    updateQuantity(state, { payload: { id, quantity } }) {
      if (!Number.isSafeInteger(quantity) || quantity < 0) return;
      if (quantity === 0) {
        state.items = state.items.filter(item => item.id !== id);
        return;
      }
      const line = state.items.find(item => item.id === id);
      if (line) line.quantity = quantity;
    }
  }
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export const selectItems = state => state.cart.items;
export const selectCount = state =>
  selectItems(state).reduce((count, item) => count + item.quantity, 0);
export const selectTotal = state =>
  selectItems(state).reduce((sum, item) => sum + item.price * item.quantity, 0);

export default cartSlice.reducer;
