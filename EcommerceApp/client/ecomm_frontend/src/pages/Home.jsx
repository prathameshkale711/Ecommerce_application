import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }
  }, []);

  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to E-Commerce App </h1>

      <div className="home-buttons">
        <Link to="/admin" className="home-btn">
          Admin Dashboard
        </Link>

        <Link to="/product" className="home-btn">
          View Products
        </Link>
      </div>
    </div>
  );
};

export default Home;
