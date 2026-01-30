import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, []);

  return (
    <div className="hero-container">
      {/* NAVBAR */}
      <nav className="hero-nav">
        <h2 className="logo">E-Commerce</h2>
        <div className="nav-links">
          <Link to="/product">Products</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="hero-content">
        <h1>
          Build. Shop. Sell.  
          <span> All in one platform</span>
        </h1>

        <p>
          A modern e-commerce platform built with React, Node & MongoDB.
        </p>

        <div className="hero-buttons">
          <Link to="/product" className="primary-btn">
            Explore Products
          </Link>

          <Link to="/admin" className="secondary-btn">
            Admin Dashboard
          </Link>
        </div>
      </div>

      {/* BACKGROUND BLUR SHAPES */}
      <div className="blur blur-one"></div>
      <div className="blur blur-two"></div>
    </div>
  );
};

export default Home;
