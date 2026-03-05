// import React, { useState } from 'react';
// import UrlForm from '../components/UrlForm';
// import UrlResult from '../components/UrlResult';
// import Footer from './Footer';

// const HomePage = () => {
//   const [result, setResult] = useState(null);

//   // ── Styles ─────────────────────────────────────────────
//   const styles = {
//     container: {
//       maxWidth: '672px',       
//       marginLeft: 'auto',
//       marginRight: 'auto',
//       padding: '16px',
//     },

//     hero: {
//       textAlign: 'center',
//       marginBottom: '32px',   
//     },

//     title: {
//       fontSize: '2.25rem',     
//       lineHeight: '2.5rem',
//       fontWeight: 800,         
//       color: '#111827',      
//       marginBottom: '8px',    
//     },

//     subtitle: {
//       color: '#6B7280',    
//       fontSize: '1.125rem',  
//       lineHeight: '1.75rem',
//     },

//     featuresGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(3, 1fr)',  
//       gap: '16px',                            
//       marginTop: '20px',                     
//     },

//     featureCard: {
//       backgroundColor: '#ffffff',
//       borderRadius: '12px',   
//       padding: '24px',        
//       textAlign: 'center',
//       boxShadow: '0 1px 2px rgba(0,0,0,0.05)',  
//     },

//     featureIcon: {
//       fontSize: '1.875rem',    
//       marginBottom: '8px',     
//     },

//     featureTitle: {
//       fontWeight: 700,   
//       marginBottom: '4px',
//     },

//     featureDesc: {
//       fontSize: '0.875rem',   
//       color: '#6B7280',        
//       margin: 0,
//     },
//   };

//   // ── Feature data ───────────────────────────────────────
//   const features = [
//     { icon: '⚡', title: 'Lightning Fast', desc: 'Redis cached redirects' },
//     { icon: '📊', title: 'Click Analytics', desc: 'Track every click' },
//     { icon: '📱', title: 'QR Codes',        desc: 'Download & share' },
//   ];

//   // ── Render ─────────────────────────────────────────────
//   return (
//     <div style={styles.container}>

//       {/* Hero */}
//       <div style={styles.hero}>
//         <h1 style={styles.title}>✂️ SnipURL — URL Shortener</h1>
//         <p style={styles.subtitle}>
//           Shorten links, generate QR codes &amp; track analytics
//         </p>
//       </div>

//       {/* Form */}
//       <UrlForm onSuccess={setResult} />

//       {/* Result */}
//       <UrlResult data={result} />

//       {/* Features */}
//       <div style={styles.featuresGrid}>
//         {features.map((f, i) => (
//           <div key={i} style={styles.featureCard}>
//             <div style={styles.featureIcon}>{f.icon}</div>
//             <h3 style={styles.featureTitle}>{f.title}</h3>
//             <p style={styles.featureDesc}>{f.desc}</p>
//           </div>
//         ))}
//       </div>

//        <Footer />
       
//     </div>
//   );
// };

// export default HomePage;


import React, { useState, useEffect } from "react";
import UrlForm from "../components/UrlForm";
import UrlResult from "../components/UrlResult";
import Footer from "./Footer";

const HomePage = () => {
  const [result, setResult] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
      setIsTablet(window.innerWidth < 900);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "#f8fafc",
    },

    container: {
      maxWidth: "1200px",
      margin: "auto",
      padding: "20px",
      width: "100%",
      flex: 1,
    },

    hero: {
      textAlign: "center",
      marginTop: "60px",
      marginBottom: "40px",
    },

    title: {
      fontSize: isMobile ? "32px" : "44px",
      fontWeight: "800",
      color: "#0f172a",
      marginBottom: "10px",
    },

    subtitle: {
      fontSize: isMobile ? "16px" : "18px",
      color: "#64748b",
      maxWidth: "600px",
      margin: "auto",
    },

    formWrapper: {
      marginTop: "30px",
      marginBottom: "30px",
      display: "flex",
      justifyContent: "center",
    },

    resultWrapper: {
      marginBottom: "30px",
    },

    featuresSection: {
      marginTop: "60px",
    },

    featuresTitle: {
      textAlign: "center",
      fontSize: "28px",
      fontWeight: "700",
      marginBottom: "30px",
      color: "#0f172a",
    },

    featuresGrid: {
      display: "grid",
      gridTemplateColumns: isMobile
        ? "1fr"
        : isTablet
        ? "repeat(2,1fr)"
        : "repeat(3,1fr)",
      gap: "24px",
    },

    featureCard: {
      background: "#ffffff",
      borderRadius: "14px",
      padding: "28px",
      textAlign: "center",
      boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
      transition: "0.2s",
    },

    featureIcon: {
      fontSize: "34px",
      marginBottom: "12px",
    },

    featureTitle: {
      fontWeight: "700",
      fontSize: "18px",
      marginBottom: "6px",
      color: "#0f172a",
    },

    featureDesc: {
      fontSize: "14px",
      color: "#64748b",
      margin: 0,
    },
  };

  const features = [
    {
      icon: "⚡",
      title: "Lightning Fast",
      desc: "Instant redirects powered by Redis caching.",
    },
    {
      icon: "📊",
      title: "Click Analytics",
      desc: "Track link performance and visitor stats.",
    },
    {
      icon: "📱",
      title: "QR Code Generator",
      desc: "Create and download QR codes instantly.",
    },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HERO */}
        <div style={styles.hero}>
          <h1 style={styles.title}>✂️ SnipURL</h1>

          <p style={styles.subtitle}>
            Shorten links, generate QR codes, and track analytics in real time.
          </p>
        </div>

        {/* FORM */}
        <div style={styles.formWrapper}>
          <UrlForm onSuccess={setResult} />
        </div>

        {/* RESULT */}
        <div style={styles.resultWrapper}>
          <UrlResult data={result} />
        </div>

        {/* FEATURES */}
        <div style={styles.featuresSection}>
          <h2 style={styles.featuresTitle}>Powerful Features</h2>

          <div style={styles.featuresGrid}>
            {features.map((f, i) => (
              <div key={i} style={styles.featureCard}>
                <div style={styles.featureIcon}>{f.icon}</div>

                <h3 style={styles.featureTitle}>{f.title}</h3>

                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default HomePage;