import React, { useEffect, useState } from "react";
import { getAllProducts } from "../api/apis.js";
import "../styles/product.css";


const ProductPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getAllProducts(localStorage.getItem("token"));
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <div className="product-page">
      <h1 className="product-title">Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product._id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.description || "No description available"}</p>
            <p className="price">₹ {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
