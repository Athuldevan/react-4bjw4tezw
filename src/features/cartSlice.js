import { createSlice } from '@reduxjs/toolkit'
const initialState = {
  carts: [],
};

const cartSlice = createSlice({
  name : 'cart',
  initialState,
  reducers : {
    addToCart(state,action) {
      state.carts.push(action.payload)
    }
  }
});
console.log(cartSlice)
export const {addToCart} = cartSlice.actions
export default cartSlice.reducer