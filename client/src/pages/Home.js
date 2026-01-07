import React from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaTruck,
  FaCog,
  FaAward,
  FaRocket,
  FaShieldAlt,
} from "react-icons/fa";
import "./Home.css";

const Home = () => {
  const features = [
    {
      icon: <FaAward />,
      title: "Premium Quality",
      description: "Durable materials and expert craftsmanship in every bag",
    },
    {
      icon: <FaCog />,
      title: "Custom Solutions",
      description: "Tailored designs with your logo and specifications",
    },
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      description: "Quick turnaround times for bulk orders",
    },
    {
      icon: <FaShieldAlt />,
      title: "Quality Guarantee",
      description: "100% satisfaction guarantee on all orders",
    },
  ];

  const stats = [
    { value: "10K+", label: "Happy Clients" },
    { value: "50K+", label: "Bags Delivered" },
    { value: "15+", label: "Years Experience" },
    { value: "99%", label: "Satisfaction Rate" },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title animate-fadeIn">
              Premium Bulk Bags for Your Business
            </h1>
            <p className="hero-subtitle animate-fadeIn">
              Customize, Order, and Get Delivered – All in One Place
            </p>
            <p className="hero-description animate-fadeIn">
              From tote bags to backpacks, create your perfect bulk order with
              our easy customization tools. Quality materials, competitive
              pricing, and lightning-fast delivery.
            </p>
            <div className="hero-buttons animate-fadeIn">
              <Link to="/catalog" className="btn btn-primary btn-large">
                <FaRocket /> Explore Catalog
              </Link>
              <Link to="/register" className="btn btn-outline btn-large">
                Get Started Free
              </Link>
            </div>
            <div className="hero-features">
              <div className="hero-feature">
                <FaCheckCircle /> Minimum Order: 50 bags
              </div>
              <div className="hero-feature">
                <FaCheckCircle /> Free Shipping on orders over $5,000
              </div>
              <div className="hero-feature">
                <FaCheckCircle /> 2-3 weeks delivery
              </div>
            </div>
          </div>
        </div>
        <div className="hero-decoration"></div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card animate-fadeIn">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose BagCraft?</h2>
            <p className="section-subtitle">
              Everything you need for your bulk bag requirements
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Get your custom bags in 4 simple steps
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Browse Catalog</h3>
              <p className="step-description">
                Explore our wide range of bag types and styles
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Customize</h3>
              <p className="step-description">
                Choose size, color, and add your logo or branding
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Place Order</h3>
              <p className="step-description">
                Review and confirm your bulk order details
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3 className="step-title">Get Delivered</h3>
              <p className="step-description">
                Receive your quality bags within 2-3 weeks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Order Your Custom Bags?</h2>
            <p className="cta-description">
              Join thousands of satisfied businesses who trust BagCraft for
              their bulk bag needs
            </p>
            <Link to="/register" className="btn btn-secondary btn-large">
              Start Your Order Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
