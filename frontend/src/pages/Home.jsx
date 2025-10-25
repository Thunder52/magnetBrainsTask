import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";

const Home = ({addToCart}) => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getProduct = async () => {
      const res = await axios.get(
        "https://jsonfakery.com/products/simple-paginate"
      );
      setProducts(res.data.data);
    };

    getProduct();
  }, []);
  return (
    <>
      
      <h1 className="text-center mb-5 font-bold text-2xl">Products</h1>
      <div className="grid grid-flow-col grid-rows-4 gap-4">
        {products.map((product) => {
          return <ProductCard product={product} addToCart={addToCart} />;
        })}
      </div>
    </>
  );
};

export default Home;
