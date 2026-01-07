import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { orderAPI, invoiceAPI } from "../utils/api";
import {
  FaFileInvoiceDollar,
  FaDownload,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";
import { toast } from "react-toastify";
import "./OrderDetail.css";

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingInvoice, setGeneratingInvoice] = useState(false);

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      const response = await orderAPI.getById(id);
      setOrder(response.data);
    } catch (error) {
      toast.error("Failed to load order details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateInvoice = async () => {
    setGeneratingInvoice(true);
    try {
      const response = await invoiceAPI.generate(id);
      toast.success("Invoice generated successfully!");
      // You can implement download functionality here
    } catch (error) {
      toast.error("Failed to generate invoice");
      console.error(error);
    } finally {
      setGeneratingInvoice(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!order) {
    return <div className="error-message">Order not found</div>;
  }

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

  return (
    <div className="order-detail-page">
      <div className="container">
        <Link to="/orders" className="back-link">
          <FaArrowLeft /> Back to Orders
        </Link>

        <div className="order-detail-header">
          <div>
            <h1>Order #{order.orderNumber}</h1>
            <p className="order-date">
              Placed on {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="header-actions">
            <span
              className={`badge badge-${getStatusColor(order.status)} badge-lg`}
            >
              {order.status}
            </span>
            <button
              onClick={handleGenerateInvoice}
              className="btn btn-secondary"
              disabled={generatingInvoice}
            >
              <FaFileInvoiceDollar />{" "}
              {generatingInvoice ? "Generating..." : "Generate Invoice"}
            </button>
          </div>
        </div>

        <div className="order-detail-grid">
          <div className="order-main-content">
            <div className="detail-section">
              <h2>Order Items</h2>
              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item-detail">
                    <div className="item-info">
                      <h3>{item.bagName}</h3>
                      <div className="item-specs">
                        <span>Size: {item.size?.name || "Standard"}</span>
                        <span>Color: {item.color?.name || "Default"}</span>
                        <span>Quantity: {item.quantity}</span>
                      </div>
                      {item.customization?.logo && (
                        <div className="item-custom">
                          <FaCheckCircle /> Custom: {item.customization.logo}
                        </div>
                      )}
                    </div>
                    <div className="item-price">
                      ${item.subtotal.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h2>Shipping Address</h2>
              <div className="address-box">
                <p>{order.shippingAddress.street}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                  {order.shippingAddress.zipCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>

            {order.notes && (
              <div className="detail-section">
                <h2>Order Notes</h2>
                <p className="order-notes">{order.notes}</p>
              </div>
            )}
          </div>

          <div className="order-sidebar-detail">
            <div className="detail-section">
              <h2>Order Summary</h2>
              <div className="summary-rows">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${order.totalAmount.toFixed(2)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="summary-row discount">
                    <span>Discount</span>
                    <span>-${order.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Tax</span>
                  <span>${order.tax.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>${order.shippingCost.toFixed(2)}</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>${order.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h2>Payment Status</h2>
              <span
                className={`badge badge-${
                  order.paymentStatus === "paid" ? "success" : "warning"
                } badge-lg`}
              >
                {order.paymentStatus}
              </span>
            </div>

            {order.estimatedDelivery && (
              <div className="detail-section">
                <h2>Estimated Delivery</h2>
                <p className="delivery-date">
                  {new Date(order.estimatedDelivery).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
