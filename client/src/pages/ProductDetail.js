import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { bagAPI } from "../utils/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { FaShoppingCart, FaCheck, FaTruck, FaClock } from "react-icons/fa";
import { toast } from "react-toastify";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [bag, setBag] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(50);
  const [customization, setCustomization] = useState({
    logo: "",
    logoPlacement: "",
    additionalText: "",
    specialInstructions: "",
  });

  useEffect(() => {
    fetchBagDetails();
  }, [id]);

  const fetchBagDetails = async () => {
    try {
      const response = await bagAPI.getById(id);
      setBag(response.data);
      if (response.data.sizes?.length > 0) {
        setSelectedSize(response.data.sizes[0]);
      }
      if (response.data.availableColors?.length > 0) {
        setSelectedColor(response.data.availableColors[0]);
      }
    } catch (error) {
      toast.error("Failed to load bag details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const calculateDiscount = () => {
    if (!bag || !bag.bulkDiscounts) return 0;

    const applicable = bag.bulkDiscounts
      .filter((d) => quantity >= d.minQuantity)
      .sort((a, b) => b.discountPercentage - a.discountPercentage)[0];

    return applicable ? applicable.discountPercentage : 0;
  };

  const calculateTotal = () => {
    if (!bag) return 0;
    const subtotal = bag.pricePerUnit * quantity;
    const discountPercent = calculateDiscount();
    const discount = (subtotal * discountPercent) / 100;
    return subtotal - discount;
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.info("Please login to add items to cart");
      navigate("/login");
      return;
    }

    if (quantity < bag.minimumOrder) {
      toast.error(`Minimum order quantity is ${bag.minimumOrder}`);
      return;
    }

    const item = {
      bagId: bag._id,
      bagName: bag.name,
      quantity,
      size: selectedSize,
      color: selectedColor,
      customization,
      pricePerUnit: bag.pricePerUnit,
      discount: (bag.pricePerUnit * quantity * calculateDiscount()) / 100,
    };

    addToCart(item);
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!bag) {
    return <div className="error-message">Bag not found</div>;
  }

  const discountPercent = calculateDiscount();

  return (
    <div className="product-detail">
      <div className="container">
        <div className="product-layout">
          <div className="product-gallery">
            <div className="main-image">
              <img
                src={bag.images?.[0] || "/placeholder-bag.jpg"}
                alt={bag.name}
              />
              {bag.inStock && (
                <span className="stock-badge">
                  <FaCheck /> In Stock
                </span>
              )}
            </div>
          </div>

          <div className="product-info-section">
            <span className="product-category">{bag.category}</span>
            <h1 className="product-title">{bag.name}</h1>
            <p className="product-description">{bag.description}</p>

            <div className="product-meta">
              <div className="meta-item">
                <FaTruck className="meta-icon" />
                <div>
                  <div className="meta-label">Lead Time</div>
                  <div className="meta-value">{bag.leadTime}</div>
                </div>
              </div>
              <div className="meta-item">
                <FaClock className="meta-icon" />
                <div>
                  <div className="meta-label">Min Order</div>
                  <div className="meta-value">{bag.minimumOrder} units</div>
                </div>
              </div>
            </div>

            <div className="price-section">
              <div className="price-main">
                <span className="price-value">${bag.pricePerUnit}</span>
                <span className="price-unit">per unit</span>
              </div>
              {discountPercent > 0 && (
                <div className="discount-badge">
                  {discountPercent}% Bulk Discount Applied!
                </div>
              )}
            </div>

            {bag.sizes && bag.sizes.length > 0 && (
              <div className="product-option">
                <label className="option-label">Size</label>
                <div className="size-options">
                  {bag.sizes.map((size, index) => (
                    <button
                      key={index}
                      className={`size-btn ${
                        selectedSize?.name === size.name ? "active" : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      <div className="size-name">{size.name}</div>
                      <div className="size-dim">{size.dimensions}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {bag.availableColors && bag.availableColors.length > 0 && (
              <div className="product-option">
                <label className="option-label">Color</label>
                <div className="color-options">
                  {bag.availableColors.map((color, index) => (
                    <button
                      key={index}
                      className={`color-btn ${
                        selectedColor?.name === color.name ? "active" : ""
                      }`}
                      onClick={() => setSelectedColor(color)}
                      title={color.name}
                    >
                      <div
                        className="color-swatch"
                        style={{ backgroundColor: color.hexCode }}
                      ></div>
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="product-option">
              <label className="option-label">
                Quantity (min: {bag.minimumOrder})
              </label>
              <input
                type="number"
                min={bag.minimumOrder}
                value={quantity}
                onChange={(e) =>
                  setQuantity(parseInt(e.target.value) || bag.minimumOrder)
                }
                className="quantity-input"
              />
            </div>

            <div className="customization-section">
              <h3>Customization (Optional)</h3>
              <input
                type="text"
                placeholder="Logo URL or description"
                value={customization.logo}
                onChange={(e) =>
                  setCustomization({ ...customization, logo: e.target.value })
                }
                className="form-input"
              />
              <input
                type="text"
                placeholder="Logo placement (e.g., Front Center)"
                value={customization.logoPlacement}
                onChange={(e) =>
                  setCustomization({
                    ...customization,
                    logoPlacement: e.target.value,
                  })
                }
                className="form-input"
              />
              <textarea
                placeholder="Special instructions..."
                value={customization.specialInstructions}
                onChange={(e) =>
                  setCustomization({
                    ...customization,
                    specialInstructions: e.target.value,
                  })
                }
                className="form-textarea"
              />
            </div>

            <div className="total-section">
              <div className="total-label">Estimated Total</div>
              <div className="total-value">${calculateTotal().toFixed(2)}</div>
            </div>

            <button
              onClick={handleAddToCart}
              className="btn btn-primary btn-large btn-block"
            >
              <FaShoppingCart /> Add to Cart
            </button>
          </div>
        </div>

        {bag.features && bag.features.length > 0 && (
          <div className="features-section">
            <h2>Features</h2>
            <ul className="features-list">
              {bag.features.map((feature, index) => (
                <li key={index}>
                  <FaCheck /> {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
