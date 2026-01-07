import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { orderAPI } from "../utils/api";
import { FaSearch, FaFilter, FaEye } from "react-icons/fa";
import { toast } from "react-toastify";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter) params.status = statusFilter;

      const response = await orderAPI.getAll(params);
      setOrders(response.data);
    } catch (error) {
      toast.error("Failed to load orders");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter((order) =>
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="page-title">My Orders</h1>

        <div className="orders-filters">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by order number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <FaFilter />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="in-production">In Production</option>
              <option value="ready">Ready</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <h3>No orders found</h3>
            <p>Start shopping to see your orders here</p>
            <Link to="/catalog" className="btn btn-primary">
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="orders-grid">
            {filteredOrders.map((order) => (
              <div key={order._id} className="order-item">
                <div className="order-header">
                  <div>
                    <h3>Order #{order.orderNumber}</h3>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <span
                    className={`badge badge-${getStatusColor(order.status)}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="order-body">
                  <div className="order-info">
                    <div className="info-item">
                      <span className="info-label">Items:</span>
                      <span className="info-value">{order.items.length}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Total:</span>
                      <span className="info-value">
                        ${order.grandTotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Payment:</span>
                      <span
                        className={`badge badge-${
                          order.paymentStatus === "paid" ? "success" : "warning"
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </div>
                  </div>

                  {order.estimatedDelivery && (
                    <div className="delivery-info">
                      <strong>Est. Delivery:</strong>{" "}
                      {new Date(order.estimatedDelivery).toLocaleDateString()}
                    </div>
                  )}
                </div>

                <div className="order-footer">
                  <Link
                    to={`/orders/${order._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    <FaEye /> View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
