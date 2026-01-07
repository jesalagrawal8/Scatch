import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { orderAPI } from "../utils/api";
import { FaTrash, FaShoppingCart, FaCheckCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import "./OrderForm.css";

const OrderForm = () => {
  const { cart, removeFromCart, clearCart, getCartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    zipCode: user?.address?.zipCode || "",
    country: user?.address?.country || "",
  });
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        items: cart,
        shippingAddress,
        notes,
      };

      const response = await orderAPI.create(orderData);
      toast.success("Order placed successfully!");
      clearCart();
      navigate(`/orders/${response.data._id}`);
    } catch (error) {
      toast.error("Failed to place order");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const subtotal = getCartTotal();
  const tax = subtotal * 0.08;
  const shipping = subtotal > 5000 ? 0 : 150;
  const total = subtotal + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <div className="container">
          <div className="empty-cart-content">
            <FaShoppingCart className="empty-cart-icon" />
            <h2>Your cart is empty</h2>
            <p>Add some bags to get started</p>
            <button
              onClick={() => navigate("/catalog")}
              className="btn btn-primary"
            >
              Browse Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-form-page">
      <div className="container">
        <h1 className="page-title">Complete Your Order</h1>

        <div className="order-layout">
          <div className="order-main">
            <div className="cart-items">
              <h2 className="section-title">Order Items</h2>
              {cart.map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="item-info">
                    <h3>{item.bagName}</h3>
                    <div className="item-details">
                      <span>Size: {item.size?.name || "Standard"}</span>
                      <span>Color: {item.color?.name || "Default"}</span>
                      <span>Quantity: {item.quantity}</span>
                    </div>
                    {item.customization?.logo && (
                      <div className="item-customization">
                        <strong>Customization:</strong>{" "}
                        {item.customization.logo}
                      </div>
                    )}
                  </div>
                  <div className="item-pricing">
                    <div className="item-price">
                      ${(item.pricePerUnit * item.quantity).toFixed(2)}
                    </div>
                    {item.discount > 0 && (
                      <div className="item-discount">
                        -${item.discount.toFixed(2)}
                      </div>
                    )}
                    <button
                      onClick={() => removeFromCart(index)}
                      className="btn-remove"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="shipping-form">
              <h2 className="section-title">Shipping Address</h2>

              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input
                  type="text"
                  className="form-input"
                  value={shippingAddress.street}
                  onChange={(e) =>
                    setShippingAddress({
                      ...shippingAddress,
                      street: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-input"
                    value={shippingAddress.city}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        city: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    className="form-input"
                    value={shippingAddress.state}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        state: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Zip Code</label>
                  <input
                    type="text"
                    className="form-input"
                    value={shippingAddress.zipCode}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        zipCode: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Country</label>
                  <input
                    type="text"
                    className="form-input"
                    value={shippingAddress.country}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        country: e.target.value,
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Order Notes (Optional)</label>
                <textarea
                  className="form-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special instructions..."
                />
              </div>
            </form>
          </div>

          <div className="order-sidebar">
            <div className="order-summary">
              <h2 className="section-title">Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              {shipping === 0 && (
                <div className="free-shipping-badge">
                  <FaCheckCircle /> Free Shipping Applied!
                </div>
              )}

              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                onClick={handleSubmit}
                className="btn btn-primary btn-block btn-large"
                disabled={loading}
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>

              <div className="order-info">
                <p>
                  <strong>Estimated Delivery:</strong> 2-3 weeks
                </p>
                <p>
                  <strong>Payment:</strong> Invoice will be generated after
                  order confirmation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
