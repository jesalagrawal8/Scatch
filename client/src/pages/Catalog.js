import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { bagAPI } from "../utils/api";
import { FaSearch, FaFilter } from "react-icons/fa";
import { toast } from "react-toastify";
import "./Catalog.css";

const Catalog = () => {
  const [bags, setBags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    fetchBags();
  }, [selectedCategory, inStockOnly]);

  const fetchBags = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (inStockOnly) params.inStock = true;

      const response = await bagAPI.getAll(params);
      setBags(response.data);
    } catch (error) {
      toast.error("Failed to load bags");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBags = bags.filter(
    (bag) =>
      bag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bag.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = [
    "Tote",
    "Backpack",
    "Messenger",
    "Duffel",
    "Shopping",
    "Custom",
  ];

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="catalog">
      <div className="container">
        <div className="catalog-header">
          <h1 className="catalog-title">Our Product Catalog</h1>
          <p className="catalog-subtitle">
            Browse our premium selection of bulk bags
          </p>
        </div>

        <div className="catalog-filters">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search bags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <FaFilter />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            <span>In Stock Only</span>
          </label>
        </div>

        {filteredBags.length === 0 ? (
          <div className="empty-state">
            <h3>No bags found</h3>
            <p>Try adjusting your filters or search term</p>
          </div>
        ) : (
          <div className="catalog-grid">
            {filteredBags.map((bag) => (
              <Link
                to={`/product/${bag._id}`}
                key={bag._id}
                className="bag-card"
              >
                <div className="bag-image">
                  <img
                    src={bag.images?.[0] || "/placeholder-bag.jpg"}
                    alt={bag.name}
                  />
                  {bag.inStock ? (
                    <span className="badge badge-success">In Stock</span>
                  ) : (
                    <span className="badge badge-warning">Pre-Order</span>
                  )}
                </div>
                <div className="bag-info">
                  <span className="bag-category">{bag.category}</span>
                  <h3 className="bag-name">{bag.name}</h3>
                  <p className="bag-description">
                    {bag.description.substring(0, 80)}...
                  </p>
                  <div className="bag-footer">
                    <div className="bag-price">
                      <span className="price-label">From</span>
                      <span className="price-value">${bag.pricePerUnit}</span>
                      <span className="price-unit">/unit</span>
                    </div>
                    <span className="bag-min-order">
                      Min: {bag.minimumOrder} units
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
