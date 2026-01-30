import React, { useEffect, useState } from "react";
import { getAllProducts } from "../api/apis";
import "../styles/product.css";

const ProductPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getAllProducts(localStorage.getItem("token"));
      setProducts(data || []);
    };
    fetchProducts();
  }, []);

  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1>Explore Products</h1>
        <p>Best quality products just for you</p>
      </header>

      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p._id}>
            <div className="img-box">
              <img
                src={p.image || "https://via.placeholder.com/400"}
                alt={p.name}
              />
              <span className="price-tag">₹ {p.price}</span>
            </div>

            <div className="card-body">
              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <div className="card-actions">
                <button className="outline-btn">Details</button>
                <button className="solid-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
