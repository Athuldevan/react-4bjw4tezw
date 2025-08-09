import React from 'react';
import { useDispatch } from 'react-redux';
import CartPage from './CartPage'
import './style.css';
import {addToCart} from './features/cartSlice'

const products = [
  { id: 1, name: 'iPhone 15 Pro', price: 999 },
  { id: 2, name: 'Samsung Galaxy S23 Ultra', price: 1199 },
  { id: 3, name: 'Google Pixel 8 Pro', price: 999 },
  { id: 4, name: 'OnePlus 11', price: 699 },
  { id: 5, name: 'Xiaomi 13 Pro', price: 899 },
  { id: 6, name: 'Sony Xperia 1 V', price: 1399 },
];

export default function App() {
  const dispatch = useDispatch();
  function handleAddToCart(product) {
    dispatch(addToCart(product));
    console.log("product is addede")
  }
  return (
    <div>
      {products.map((product) => (
        <div>
          {product.name}
          <button onClick={() => handleAddToCart(product)}>Add to cart </button>
          <hr />
        </div>
      ))}
    <>
    <CartPage/>
    </>
    </div>
  );
}
