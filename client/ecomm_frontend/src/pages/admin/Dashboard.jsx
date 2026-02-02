import React, { useEffect } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { getUserDetails } from "../../api/apis.js";
import "../../styles/adminDashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const token = localStorage.getItem("token");
        const user = await getUserDetails(token);

        if (user.role !== "admin") {
          navigate("/");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchUserDetails();
  }, []);

  return (
    <div className="admin-wrapper">
    
      <aside className="sidebar">
        <h2 className="sidebar-logo">Admin Panel</h2>

        <nav className="sidebar-nav">
          <Link to="/admin/user-listing"> Users</Link>
          <Link to="/admin/order-tracking"> Orders</Link>
          <Link to="/admin/create-product"> Products</Link>
        </nav>
      </aside>

     
      <div className="main-section">
        <header className="admin-header">
          <h1>Dashboard</h1>
          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
