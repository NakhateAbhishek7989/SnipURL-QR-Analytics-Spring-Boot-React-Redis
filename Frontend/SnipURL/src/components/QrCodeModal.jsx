import React from 'react';
import { getQrCode } from '../services/api';
import { FiX, FiDownload } from 'react-icons/fi';

const QrCodeModal = ({ shortCode, onClose }) => {
  const qrUrl = getQrCode(shortCode, 300);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = `${shortCode}-qr.png`;
    link.click();
  };

  return (
    <>
      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          animation: fadeIn 0.3s ease-out;
        }

        .modal-card {
          background: #ffffff;
          border-radius: 24px;
          width: 100%;
          max-width: 380px;
          padding: 32px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .modal-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #1e293b;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .close-btn {
          background: #f1f5f9;
          border: none;
          color: #64748b;
          padding: 8px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
        }

        .close-btn:hover {
          background: #e2e8f0;
          color: #1e293b;
          transform: rotate(90deg);
        }

        .qr-container {
          background: #f8fafc;
          padding: 20px;
          border-radius: 20px;
          border: 2px dashed #e2e8f0;
          display: flex;
          justify-content: center;
          margin-bottom: 24px;
        }

        .qr-image {
          width: 100%;
          height: auto;
          max-width: 240px;
          border-radius: 12px;
          mix-blend-mode: multiply; /* Makes white background of QR blend with container */
        }

        .download-btn {
          width: 100%;
          background: #4f46e5;
          color: white;
          border: none;
          padding: 14px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .download-btn:hover {
          background: #4338ca;
          box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.3);
        }

        .shortcode-label {
          display: block;
          text-align: center;
          font-size: 0.875rem;
          color: #94a3b8;
          margin-bottom: 16px;
          font-family: monospace;
          background: #f8fafc;
          padding: 4px 0;
          border-radius: 6px;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleIn {
          from { transform: scale(0.9) translateY(10px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>

      <div className="modal-overlay" onClick={onClose}>
        {/* onClick stopPropagation prevents closing modal when clicking inside the card */}
        <div className="modal-card" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3 className="modal-title">
              <span>📱</span> QR Code
            </h3>
            <button onClick={onClose} className="close-btn">
              <FiX size={20} />
            </button>
          </div>

          <div className="qr-container">
            <img src={qrUrl} alt="QR Code" className="qr-image" />
          </div>

          <span className="shortcode-label">Code: {shortCode}</span>

          <button onClick={handleDownload} className="download-btn">
            <FiDownload size={18} /> Download Image
          </button>
        </div>
      </div>
    </>
  );
};

export default QrCodeModal;