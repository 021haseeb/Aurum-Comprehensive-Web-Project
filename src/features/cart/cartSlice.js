// cartSlice.js
import { createSlice } from "@reduxjs/toolkit";
const items = JSON.parse(localStorage.getItem("cartItems"));
const totalQuantity = JSON.parse(localStorage.getItem("totalQuantity"));
const totalPrice = JSON.parse(localStorage.getItem("totalPrice"));

const initialState = { 
  items: items ?? [],
  totalQuantity: totalQuantity ??  0,
  totalPrice: totalPrice ? totalPrice : 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    resetCart: (state) => {
      localStorage.removeItem("cartItems");
      localStorage.removeItem("totalQuantity");
      localStorage.removeItem("totalPrice");
      
      // Reset the state
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
    addItemToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item._id === newItem._id);

      if (existingItem) {
        existingItem.selectedQuantity += newItem.selectedQuantity;
        localStorage.setItem('cartItems', JSON.stringify(state.items))

      } else {
        state.items.push(newItem);
        localStorage.setItem('cartItems', JSON.stringify(state.items))
      }
      
      state.totalQuantity += newItem.selectedQuantity;
      localStorage.setItem('totalQuantity', JSON.stringify(state.totalQuantity))

      state.totalPrice += newItem.price * newItem.selectedQuantity;
      localStorage.setItem('totalPrice', JSON.stringify(state.totalPrice))

    },
    removeItemFromCart(state, action) {
      const itemId = action.payload;
      const itemToRemove = state.items.find(item => item._id === itemId);
      
      if (itemToRemove) {
        state.totalQuantity -= itemToRemove.selectedQuantity;
        localStorage.setItem('totalQuantity', JSON.stringify(state.totalQuantity))

        state.totalPrice -= itemToRemove.price * itemToRemove.selectedQuantity;
        localStorage.setItem('totalPrice', JSON.stringify(state.totalPrice))

        state.items = state.items.filter(item => item._id !== itemId);
        localStorage.setItem('cartItems', JSON.stringify(state.items))

      }
    },
    updateQuantity(state, action) {
      const { itemId, newQuantity } = action.payload;
      const itemToUpdate = state.items.find(item => item._id === itemId);
      
      if (itemToUpdate) {
        state.totalQuantity += (newQuantity - itemToUpdate.selectedQuantity);
        localStorage.setItem('totalQuantity', JSON.stringify(state.totalQuantity))

        state.totalPrice += (newQuantity - itemToUpdate.selectedQuantity) * itemToUpdate.price;
        localStorage.setItem('totalPrice', JSON.stringify(state.totalPrice))

        itemToUpdate.selectedQuantity = newQuantity;
        localStorage.setItem('cartItems', JSON.stringify(state.items))


      }
    },
  },
});

export const { addItemToCart, removeItemFromCart, updateQuantity ,resetCart} = cartSlice.actions;
export default cartSlice.reducer;
