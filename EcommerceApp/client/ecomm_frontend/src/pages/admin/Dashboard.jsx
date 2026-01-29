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
    <div className="admin-layout">
      
      <aside className="admin-sidebar">
        <h2 className="admin-logo">Admin Panel</h2>

        <nav>
          <Link to="/admin/user-listing">Users</Link>
          <Link to="/admin/order-tracking"> Orders</Link>
          <Link to="/admin/create-product"> Products</Link>
        </nav>
      </aside>

      
      <main className="admin-content">
        <h1>Dashboard</h1>
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
