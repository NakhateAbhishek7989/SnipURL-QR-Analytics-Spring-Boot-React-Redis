import React, { useEffect, useRef, useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { FiCopy, FiCheck, FiExternalLink } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import QrCodeModal from './QrCodeModal';
import toast from 'react-hot-toast';

const UrlResult = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const resultRef = useRef(null);

  const handleCopy = () => {
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

   useEffect(() => {
    if (data && resultRef.current) {
      resultRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }, [data]);

  
  if (!data) return null;

  return (
    <>
      <style>{`
        .result-card {
          background: #f0fdf4;
          border: 2px solid #bbf7d0;
          border-radius: 20px;
          padding: 24px;
          margin-top: 24px;
          animation: slideUp 0.4s ease-out;
          position: relative;
          overflow: hidden;
        }

        /* Subtle success pattern background */
        .result-card::before {
          content: '✓';
          position: absolute;
          right: -10px;
          top: -10px;
          font-size: 100px;
          color: #dcfce7;
          font-weight: 900;
          z-index: 0;
        }

        .result-content {
          position: relative;
          z-index: 1;
        }

        .label-text {
          font-size: 0.875rem;
          font-weight: 600;
          color: #166534;
          margin-bottom: 12px;
          display: block;
        }

        .url-display-group {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #ffffff;
          padding: 12px 16px;
          border-radius: 14px;
          border: 1px solid #dcfce7;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }

        .short-url-link {
          flex: 1;
          font-size: 1.125rem;
          font-weight: 700;
          color: #4f46e5;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          word-break: break-all;
        }

        .short-url-link:hover {
          color: #4338ca;
          text-decoration: underline;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .icon-btn {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 10px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          color: #475569;
        }

        .icon-btn:hover {
          background: #ffffff;
          border-color: #4f46e5;
          color: #4f46e5;
          transform: translateY(-2px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .icon-btn.copied {
          border-color: #22c55e;
          background: #f0fdf4;
        }

        .details-box {
          margin-top: 16px;
          padding-top: 16px;
          border-top: 1px dashed #bbf7d0;
        }

        .detail-item {
          font-size: 0.75rem;
          color: #166534;
          opacity: 0.8;
          margin: 4px 0;
          display: flex;
          justify-content: space-between;
        }

        .detail-value {
          font-weight: 600;
          max-width: 250px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 480px) {
          .url-display-group { flex-direction: column; align-items: stretch; }
          .action-buttons { justify-content: flex-end; }
        }
      `}</style>

      <div ref={resultRef} className="result-card">
        <div className="result-content">
          <span className="label-text">Success! Your link is ready:</span>

          <div className="url-display-group">
            <a
              href={data.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="short-url-link"
            >
              {data.shortUrl} <FiExternalLink size={16} />
            </a>

            <div className="action-buttons">
              {/* Copy Button */}
              <CopyToClipboard text={data.shortUrl} onCopy={handleCopy}>
                <button className={`icon-btn ${copied ? 'copied' : ''}`} title="Copy Link">
                  {copied ? <FiCheck className="text-green-500" /> : <FiCopy />}
                </button>
              </CopyToClipboard>

              {/* QR Code Button */}
              <button
                onClick={() => setShowQr(true)}
                className="icon-btn"
                title="Generate QR Code"
              >
                <BsQrCode />
              </button>
            </div>
          </div>

          <div className="details-box">
            <div className="detail-item">
              <span>Original Destination:</span>
              <span className="detail-value">{data.originalUrl}</span>
            </div>
            <div className="detail-item">
              <span>Expires On:</span>
              <span className="detail-value">
                {new Date(data.expiresAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {showQr && (
        <QrCodeModal shortCode={data.shortCode} onClose={() => setShowQr(false)} />
      )}
    </>
  );
};

export default UrlResult;