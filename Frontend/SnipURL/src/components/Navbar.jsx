import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiLink, FiBarChart2, FiHome } from 'react-icons/fi';

const Navbar = () => {
  const location = useLocation();

  // Helper to determine active class
  const getActiveClass = (path) => (location.pathname === path ? 'active' : '');

  return (
    <>
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(226, 232, 240, 0.8);
          height: 70px;
          display: flex;
          align-items: center;
          font-family: 'Inter', system-ui, sans-serif;
        }

        .nav-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        /* Logo Styling */
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-size: 1.5rem;
          font-weight: 800;
          color: #4f46e5; /* Modern Indigo */
          letter-spacing: -0.5px;
          transition: transform 0.2s ease;
        }

        .nav-logo:hover {
          transform: scale(1.02);
        }

        .nav-logo-icon {
          font-size: 1.75rem;
          background: #eef2ff;
          padding: 6px;
          border-radius: 10px;
        }

        /* Menu Links */
        .nav-menu {
          display: flex;
          gap: 8px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: #64748b;
          font-weight: 500;
          font-size: 0.95rem;
          padding: 8px 16px;
          border-radius: 8px;
          transition: all 0.2s ease;
          position: relative;
        }

        .nav-link:hover {
          color: #4f46e5;
          background: #f8fafc;
        }

        /* Active State */
        .nav-link.active {
          color: #4f46e5;
          background: #eef2ff;
        }

        /* Tablet/Mobile tweak */
        @media (max-width: 640px) {
          .nav-container { padding: 0 16px; }
          .nav-link span { display: none; } /* Hide text on small screens */
          .nav-link { padding: 10px; }
        }
      `}</style>

      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <FiLink className="nav-logo-icon" />
            <span>SnipURL</span>
          </Link>

          {/* Nav Links */}
          <div className="nav-menu">
            <Link to="/" className={`nav-link ${getActiveClass('/')}`}>
              <FiHome /> <span>Home</span>
            </Link>
            <Link to="/dashboard" className={`nav-link ${getActiveClass('/dashboard')}`}>
              <FiBarChart2 /> <span>Dashboard</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;