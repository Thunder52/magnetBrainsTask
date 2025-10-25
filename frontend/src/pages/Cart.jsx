import { Link } from "react-router-dom";
import {useState} from 'react';
import axios from 'axios';
import {loadStripe} from '@stripe/stripe-js'

const stripePromise=loadStripe(import.meta.env.VITE_PUBLISHABLE_KEY);

const CartPage = ({ cartItems }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.product.price*item.quantity), 0);
  const [email,setEmail]=useState('');

  const backendUrl=import.meta.env.VITE_BACKEND_URL||'http://localhost:5000'

  const checkout = async () => {
    if (!email) return alert('Please enter an email');
    if (cartItems.length === 0) return alert('Cart is empty');

    try {
      
      const { data } = await axios.post(`${backendUrl}/create`, {
        items: cartItems,
        email
      });
      console.log(data);

      if(data.url){
        window.location.href=data.url
      }
    } catch (err) {
      console.error('checkout error', err);
      alert('Could not start checkout: ' + (err.response?.data?.error || err.message));
    }
  };

  return (

    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-600 mb-4">Your cart is empty</p>
          <Link to="/" className="bg-blue-600 text-white px-4 py-2 rounded-md">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-md object-cover"
                />
                <div>
                  <h2 className="font-semibold">{item.product.name}</h2>
                  <p className="text-gray-600">${item.product.price}</p>
                  <p className="text-gray-600">{item.quantity}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center border-t pt-4 mt-6">
            <h2 className="text-xl font-bold">Total: ${total}</h2>

            <div style={{ marginTop: 8 }}>
        <input type="email" placeholder="Email for receipt" value={email}
               onChange={e => setEmail(e.target.value)} style={{ width: '100%', marginBottom: 8 }} />
        <button className="btn" onClick={checkout}>Proceed to Checkout</button>
      </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;