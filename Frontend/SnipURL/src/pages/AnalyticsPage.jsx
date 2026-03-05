// import React, { useEffect, useState } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { getAnalytics } from '../services/api';
// import { ClicksOverTimeChart, DeviceChart, BrowserChart } from '../components/AnalyticsChart';
// import { FiArrowLeft } from 'react-icons/fi';
// import toast from 'react-hot-toast';

// const AnalyticsPage = () => {
//   const { shortCode } = useParams();
//   const [analytics, setAnalytics] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchAnalytics = async () => {
//       try {
//         const response = await getAnalytics(shortCode);
//         console.log(response);

        
//         setAnalytics(response.data);
//       } catch (error) {
//         toast.error('Failed to load analytics');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAnalytics();
//   }, [shortCode]);

//   console.log(analytics);
  
//   if (loading) return <div className="text-center py-12">Loading analytics...</div>;
//   if (!analytics) return <div className="text-center py-12">No data found</div>;

//   return (
//     <div>
//       {/* Header */}
//       <Link to="/dashboard" className="flex items-center gap-1 text-blue-600 hover:underline mb-4">
//         <FiArrowLeft /> Back to Dashboard
//       </Link>

//       <div className="bg-white rounded-xl shadow-md p-6 mb-6">
//         <h1 className="text-2xl font-bold mb-2">
//           📊 Analytics for <span className="text-blue-600">/{analytics.shortCode}</span>
//         </h1>
//         <p className="text-gray-500 truncate">Original: {analytics.originalUrl}</p>
//         <div className="mt-4 inline-block bg-blue-100 text-blue-800 text-2xl font-bold px-6 py-3 rounded-xl">
//           🖱️ {analytics.totalClicks} Total Clicks
//         </div>
//       </div>

//       {/* Charts Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {analytics.clicksByDate && Object.keys(analytics.clicksByDate).length > 0 && (
//           <div className="lg:col-span-2">
//             <ClicksOverTimeChart data={analytics.clicksByDate} />
//           </div>
//         )}

//         {analytics.clicksByDevice && Object.keys(analytics.clicksByDevice).length > 0 && (
//           <DeviceChart data={analytics.clicksByDevice} />
//         )}

//         {analytics.clicksByBrowser && Object.keys(analytics.clicksByBrowser).length > 0 && (
//           <BrowserChart data={analytics.clicksByBrowser} />
//         )}
//       </div>

//       {analytics.totalClicks === 0 && (
//         <div className="text-center py-12 text-gray-400">
//           <p className="text-xl">No clicks yet</p>
//           <p>Share your short URL to start tracking analytics!</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AnalyticsPage;


import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnalytics } from '../services/api';
import { ClicksOverTimeChart, DeviceChart, BrowserChart } from '../components/AnalyticsChart';
import { FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';

const styles = {
  page: {
    padding: "30px",
    background: "#f5f7fb",
    minHeight: "100vh",
    fontFamily: "sans-serif"
  },

  backBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "#2563eb",
    textDecoration: "none",
    marginBottom: "20px",
    fontWeight: "500"
  },

  headerCard: {
    background: "linear-gradient(135deg,#3b82f6,#6366f1)",
    borderRadius: "16px",
    padding: "30px",
    color: "white",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    marginBottom: "30px"
  },

  title: {
    fontSize: "26px",
    fontWeight: "700"
  },

  url: {
    marginTop: "8px",
    opacity: "0.9",
    wordBreak: "break-all"
  },

  clickBox: {
    marginTop: "20px",
    background: "rgba(255,255,255,0.2)",
    padding: "14px 25px",
    borderRadius: "12px",
    fontSize: "22px",
    fontWeight: "700",
    display: "inline-block",
    backdropFilter: "blur(4px)"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
    gap: "25px"
  },

  empty: {
    textAlign: "center",
    padding: "60px",
    color: "#9ca3af",
    fontSize: "18px"
  },

  loader: {
    textAlign: "center",
    padding: "60px",
    fontSize: "20px",
    color: "#6b7280"
  }
};

const AnalyticsPage = () => {
  const { shortCode } = useParams();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await getAnalytics(shortCode);
        setAnalytics(response.data);
      } catch (error) {
        toast.error('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [shortCode]);

  if (loading) return <div style={styles.loader}>Loading analytics...</div>;
  if (!analytics) return <div style={styles.loader}>No data found</div>;

  return (
    <div style={styles.page}>

      <Link to="/dashboard" style={styles.backBtn}>
        <FiArrowLeft /> Back to Dashboard
      </Link>

      <div style={styles.headerCard}>
        <div style={styles.title}>
          📊 Analytics for /{analytics.shortCode}
        </div>

        <div style={styles.url}>
          Original URL: {analytics.originalUrl}
        </div>

        <div style={styles.clickBox}>
          🖱 {analytics.totalClicks} Total Clicks
        </div>
      </div>

      <div style={styles.grid}>

        {analytics.clicksByDate && Object.keys(analytics.clicksByDate).length > 0 && (
          <ClicksOverTimeChart data={analytics.clicksByDate} />
        )}

        {analytics.clicksByDevice && Object.keys(analytics.clicksByDevice).length > 0 && (
          <DeviceChart data={analytics.clicksByDevice} />
        )}

        {analytics.clicksByBrowser && Object.keys(analytics.clicksByBrowser).length > 0 && (
          <BrowserChart data={analytics.clicksByBrowser} />
        )}

      </div>

      {analytics.totalClicks === 0 && (
        <div style={styles.empty}>
          <p style={{fontSize:"24px"}}>No clicks yet 😔</p>
          <p>Share your short URL to start tracking analytics!</p>
        </div>
      )}

    </div>
  );
};

export default AnalyticsPage;