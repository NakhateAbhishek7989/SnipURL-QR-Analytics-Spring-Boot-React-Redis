import React, { useState, useEffect } from "react";

const Footer = () => {

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    footer: {
      marginTop: "60px",
      background: "#f8fafc",
      color: "#1e293b",
      padding: "50px 20px 20px 20px",
      borderTop: "1px solid #e2e8f0"
    },

    container: {
      maxWidth: "1100px",
      margin: "auto"
    },

    grid: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr 1fr 1fr",
      gap: "30px",
      marginBottom: "30px"
    },

    brandTitle: {
      fontSize: "22px",
      fontWeight: "700",
      marginBottom: "10px"
    },

    description: {
      color: "#64748b",
      fontSize: "14px",
      lineHeight: "1.6"
    },

    columnTitle: {
      fontWeight: "600",
      marginBottom: "12px",
      fontSize: "16px"
    },

    link: {
      display: "block",
      color: "#475569",
      fontSize: "14px",
      marginBottom: "8px",
      textDecoration: "none",
      cursor: "pointer",
      transition: "0.2s"
    },

    socialRow: {
      marginTop: "12px",
      display: "flex",
      gap: "10px"
    },

    socialIcon: {
      background: "#e2e8f0",
      padding: "8px 12px",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "14px"
    },

    bottom: {
      borderTop: "1px solid #e2e8f0",
      paddingTop: "15px",
      textAlign: "center",
      fontSize: "14px",
      color: "#64748b"
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        <div style={styles.grid}>

          {/* Brand */}
          <div>
            <div style={styles.brandTitle}>✂️ SnipURL</div>

            <p style={styles.description}>
              The modern URL shortener to create clean links,
              generate QR codes, and track analytics in real time.
            </p>

            <div style={styles.socialRow}>
              <span style={styles.socialIcon}>🐦</span>
              <span style={styles.socialIcon}>💼</span>
              <span style={styles.socialIcon}>📷</span>
            </div>
          </div>

          {/* Product */}
          <div>
            <div style={styles.columnTitle}>Product</div>

            <a style={styles.link}>URL Shortener</a>
            <a style={styles.link}>QR Generator</a>
            <a style={styles.link}>Analytics</a>
            <a style={styles.link}>API</a>
          </div>

          {/* Resources */}
          <div>
            <div style={styles.columnTitle}>Resources</div>

            <a style={styles.link}>Documentation</a>
            <a style={styles.link}>Guides</a>
            <a style={styles.link}>Blog</a>
            <a style={styles.link}>Support</a>
          </div>

          {/* Company */}
          <div>
            <div style={styles.columnTitle}>Company</div>

            <a style={styles.link}>About</a>
            <a style={styles.link}>Privacy</a>
            <a style={styles.link}>Terms</a>
            <a style={styles.link}>Contact</a>
          </div>

        </div>

        {/* Bottom */}
        <div style={styles.bottom}>
          © {new Date().getFullYear()} SnipURL • Built with Nakhate Abhsihek Shivaji ❤️ All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;