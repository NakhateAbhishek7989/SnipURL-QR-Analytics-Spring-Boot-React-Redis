// import React from 'react';
// import { Line, Doughnut, Bar } from 'react-chartjs-2';
// import {
//   Chart as ChartJS,
//   CategoryScale, LinearScale, PointElement,
//   LineElement, ArcElement, BarElement,
//   Title, Tooltip, Legend, Filler,
// } from 'chart.js';

// ChartJS.register(
//   CategoryScale, LinearScale, PointElement,
//   LineElement, ArcElement, BarElement,
//   Title, Tooltip, Legend, Filler
// );

// // ==================== CLICKS OVER TIME (Line Chart) ====================
// export const ClicksOverTimeChart = ({ data }) => {
//   const chartData = {
//     labels: Object.keys(data),
//     datasets: [
//       {
//         label: 'Clicks',
//         data: Object.values(data),
//         borderColor: '#3B82F6',
//         backgroundColor: 'rgba(59, 130, 246, 0.1)',
//         fill: true,
//         tension: 0.4,
//       },
//     ],
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-md p-6">
//       <h3 className="text-lg font-bold mb-4">📈 Clicks Over Time</h3>
//       <Line data={chartData} options={{ responsive: true }} />
//     </div>
//   );
// };

// // ==================== DEVICE BREAKDOWN (Doughnut Chart) ====================
// export const DeviceChart = ({ data }) => {
//   const chartData = {
//     labels: Object.keys(data),
//     datasets: [
//       {
//         data: Object.values(data),
//         backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
//       },
//     ],
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-md p-6">
//       <h3 className="text-lg font-bold mb-4">📱 Device Breakdown</h3>
//       <Doughnut data={chartData} options={{ responsive: true }} />
//     </div>
//   );
// };

// // ==================== BROWSER BREAKDOWN (Bar Chart) ====================
// export const BrowserChart = ({ data }) => {
//   const chartData = {
//     labels: Object.keys(data),
//     datasets: [
//       {
//         label: 'Clicks',
//         data: Object.values(data),
//         backgroundColor: ['#3B82F6', '#EF4444', '#F59E0B', '#8B5CF6', '#6B7280'],
//       },
//     ],
//   };

//   return (
//     <div className="bg-white rounded-xl shadow-md p-6">
//       <h3 className="text-lg font-bold mb-4">🌐 Browser Breakdown</h3>
//       <Bar data={chartData} options={{ responsive: true }} />
//     </div>
//   );
// };

import React from 'react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, ArcElement, BarElement,
  Title, Tooltip, Legend, Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, ArcElement, BarElement,
  Title, Tooltip, Legend, Filler
);

const cardStyle = {
  background: "#ffffff",
  borderRadius: "16px",
  padding: "25px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  transition: "0.3s",
};

const titleStyle = {
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "15px",
  color: "#374151"
};

// ==================== CLICKS OVER TIME ====================

export const ClicksOverTimeChart = ({ data }) => {

  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        label: 'Clicks',
        data: Object.values(data),
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59,130,246,0.15)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#3B82F6",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false }
    }
  };

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>📈 Clicks Over Time</div>
      <Line data={chartData} options={options}/>
    </div>
  );
};

// ==================== DEVICE BREAKDOWN ====================

export const DeviceChart = ({ data }) => {

  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
        backgroundColor: [
          "#3B82F6",
          "#10B981",
          "#F59E0B",
          "#EF4444"
        ],
      },
    ],
  };

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>📱 Device Breakdown</div>
      <Doughnut data={chartData}/>
    </div>
  );
};

// ==================== BROWSER BREAKDOWN ====================

export const BrowserChart = ({ data }) => {

  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        label: "Clicks",
        data: Object.values(data),
        backgroundColor: [
          "#3B82F6",
          "#EF4444",
          "#F59E0B",
          "#8B5CF6",
          "#6B7280"
        ],
      },
    ],
  };

  const options = {
    plugins: {
      legend: { display: false }
    }
  };

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>🌐 Browser Breakdown</div>
      <Bar data={chartData} options={options}/>
    </div>
  );
};