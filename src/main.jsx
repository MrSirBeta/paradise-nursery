import React from 'react';
import { createRoot } from 'react-dom/client';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/fraunces';
import cartReducer from './CartSlice.jsx';
import { plants } from './ProductList.jsx';
import App from './App.jsx';
import './App.css';

const storageKey = 'paradise.cart.v1';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const items = [];
    // Rebuild prices from the catalog. Only IDs and quantities are saved.
    for (const { id, quantity } of saved) {
      const plant = plants.find(p => p.id === id);
      if (plant && Number.isSafeInteger(quantity) && quantity > 0 &&
          !items.some(item => item.id === id)) {
        items.push({ id, quantity, price: plant.price });
      }
    }
    return { items };
  } catch {
    return { items: [] };
  }
}

const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: { cart: loadCart() }
});

store.subscribe(() => {
  try {
    const items = store.getState().cart.items.map(({ id, quantity }) => ({ id, quantity }));
    localStorage.setItem(storageKey, JSON.stringify(items));
  } catch {
    // The store also works in browsers that block local storage.
  }
});

createRoot(document.getElementById('root')).render(
  <Provider store={store}><App /></Provider>
);
