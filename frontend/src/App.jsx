import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Cart from './pages/Cart'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import { useNavigate } from 'react-router-dom'
import Success from './pages/Success'
import Failure from './pages/Failure'
function App() {

  const[cartCount,setCardCount]=useState(0);
  const [cart,setCart]=useState([]);
  const navigate=useNavigate();

  
  const onCartClick=()=>{
    navigate('/cart');
  }

  const addToCart=(product)=>{
    setCart(prev=>{
      const existing=prev.find((item)=>item.id===product.id);
      if(existing){
        return prev.map((item)=>{
          item.id===product.id?{...item,quantity:quantity+1}:{...item};
        });
      }else{
        return [...prev,{product,quantity:1}]
      }
    });
    setCardCount(cartCount+1);
  }

  const handleCheckout=()=>{

  }

  return (
    <>
      <Navbar cartCount={cartCount} onCartClick={onCartClick} />
      <Routes>
        <Route path='/' element={<Home addToCart={addToCart} />} />
        <Route path='/cart' element={<Cart cartItems={cart} handleCheckout={handleCheckout}  />} />
        <Route path='/success' element={<Success />} />
        <Route path='/failure' element={<Failure />} />
      </Routes>
      </>
      
  )
}

export default App
