import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { orderAPI } from "../utils/api";
import {
  FaShoppingBag,
  FaDollarSign,
  FaChartLine,
  FaHistory,
  FaUser,
} from "react-icons/fa";
import "./Dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await orderAPI.getAll();
      setOrders(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const recentOrders = orders.slice(0, 5);
  const pendingOrders = orders.filter(
    (o) => o.status === "pending" || o.status === "confirmed"
  ).length;

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Welcome back, {user?.name}! 👋</h1>
            <p className="dashboard-subtitle">
              {user?.isExistingCustomer ? "Valued Customer" : "New Customer"} -
              Here's your overview
            </p>
          </div>
          <Link to="/catalog" className="btn btn-primary">
            Browse Catalog
          </Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ background: "var(--gradient-1)" }}
            >
              <FaShoppingBag />
            </div>
            <div className="stat-details">
              <div className="stat-value">{user?.totalOrders || 0}</div>
              <div className="stat-label">Total Orders</div>
            </div>
          </div>

          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ background: "var(--gradient-2)" }}
            >
              <FaDollarSign />
            </div>
            <div className="stat-details">
              <div className="stat-value">
                ${user?.totalSpent?.toFixed(2) || "0.00"}
              </div>
              <div className="stat-label">Total Spent</div>
            </div>
          </div>

          <div className="stat-card">
            <div
              className="stat-icon"
              style={{ background: "var(--gradient-3)" }}
            >
              <FaChartLine />
            </div>
            <div className="stat-details">
              <div className="stat-value">{pendingOrders}</div>
              <div className="stat-label">Active Orders</div>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="recent-orders">
            <div className="section-header">
              <h2>
                <FaHistory /> Recent Orders
              </h2>
              <Link to="/orders" className="view-all-link">
                View All
              </Link>
            </div>

            {loading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="empty-state">
                <p>No orders yet. Start shopping!</p>
                <Link to="/catalog" className="btn btn-primary">
                  Browse Catalog
                </Link>
              </div>
            ) : (
              <div className="orders-list">
                {recentOrders.map((order) => (
                  <Link
                    to={`/orders/${order._id}`}
                    key={order._id}
                    className="order-card"
                  >
                    <div className="order-number">
                      <strong>Order #{order.orderNumber}</strong>
                      <span
                        className={`badge badge-${getStatusColor(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="order-details">
                      <span>{order.items.length} items</span>
                      <span>${order.grandTotal.toFixed(2)}</span>
                      <span>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <div className="action-buttons">
              <Link to="/catalog" className="action-card">
                <FaShoppingBag className="action-icon" />
                <h3>Browse Products</h3>
                <p>Explore our catalog</p>
              </Link>
              <Link to="/orders" className="action-card">
                <FaHistory className="action-icon" />
                <h3>View Orders</h3>
                <p>Check order history</p>
              </Link>
              <Link to="/profile" className="action-card">
                <FaUser className="action-icon" />
                <h3>Edit Profile</h3>
                <p>Update your details</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const getStatusColor = (status) => {
  const colors = {
    pending: "warning",
    confirmed: "primary",
    "in-production": "primary",
    ready: "success",
    shipped: "success",
    delivered: "success",
    cancelled: "error",
  };
  return colors[status] || "primary";
};

export default Dashboard;
