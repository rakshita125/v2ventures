import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Building2, PieChart, User, Menu, X, Landmark, Home } from "lucide-react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/", icon: <Home size={18} /> },
    { name: "Portfolio", path: "/portfolio", icon: <PieChart size={18} /> },
    { name: "Account", path: "/account", icon: <User size={18} /> },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "glass-effect py-3" : "py-6"}`}>
      <div className="container flex-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" className="flex-center" style={{ gap: '10px' }}>
          <div className="flex-center bg-primary" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--primary)' }}>
            <Building2 color="#000" size={24} />
          </div>
          <span className="heading" style={{ fontSize: '20px', color: 'var(--text-main)' }}>PREMIUM <span style={{ color: 'var(--primary)' }}>CONSTRUCT</span></span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '30px' }} className="hidden-mobile">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`flex-center`} 
              style={{ 
                gap: '8px', 
                color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-dim)',
                transition: 'var(--transition-smooth)',
                fontWeight: location.pathname === link.path ? '600' : '400'
              }}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        <button className="btn-primary hidden-mobile">
          Investor Portal
        </button>

        {/* Mobile Toggle */}
        <div className="show-mobile" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>
      
      {/* Mobile Menu logic would go here but keeping it simple for now */}
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer style={{ background: '#050609', borderTop: '1px solid var(--glass-border)', padding: '60px 0 30px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
          <div>
             <Link to="/" className="flex-center" style={{ gap: '10px', justifyContent: 'flex-start' }}>
              <div className="flex-center bg-primary" style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary)' }}>
                <Building2 color="#000" size={18} />
              </div>
              <span className="heading" style={{ fontSize: '18px' }}>PREMIUM <span style={{ color: 'var(--primary)' }}>CONSTRUCT</span></span>
            </Link>
            <p style={{ color: 'var(--text-dim)', marginTop: '20px', lineHeight: '1.6' }}>
              Building the future with sustainable excellence and premium real estate investment opportunities.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px' }}>Services</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>Civil Engineering</li>
              <li>Real Estate Development</li>
              <li>Project Management</li>
              <li>Investment Advisory</li>
            </ul>
          </div>
          <div>
             <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-dim)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/account">Account</Link></li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '20px' }}>Contact</h4>
            <p style={{ color: 'var(--text-dim)' }}>
              123 Skyline Towers<br />
              Dubai, Marina District<br />
              info@premiumconstruct.com<br />
              +971 4 123 4567
            </p>
          </div>
        </div>
        <div style={{ marginTop: '60px', paddingTop: '30px', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-dim)', fontSize: '14px' }}>
           &copy; 2026 Premium Construct Inc. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
