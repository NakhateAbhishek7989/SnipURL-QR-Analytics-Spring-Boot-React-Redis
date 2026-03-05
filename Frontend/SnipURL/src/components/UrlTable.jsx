import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiBarChart2, FiExternalLink } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const UrlTable = ({ urls, onDelete, onShowQr }) => {
  return (
    <>
      <style>{`
        .table-container {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
          border: 1px solid #f1f5f9;
          overflow: hidden;
          margin-top: 24px;
        }

        .responsive-wrapper {
          overflow-x: auto;
        }

        .custom-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-family: 'Inter', sans-serif;
        }

        .custom-table th {
          background: #f8fafc;
          padding: 16px 24px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #64748b;
          border-bottom: 1px solid #f1f5f9;
        }

        .custom-table td {
          padding: 18px 24px;
          font-size: 0.9rem;
          color: #334155;
          border-bottom: 1px solid #f8fafc;
          vertical-align: middle;
        }

        .custom-table tr:last-child td {
          border-bottom: none;
        }

        .custom-table tr:hover {
          background-color: #fbfcfe;
        }

        /* Short Link Style */
        .short-link {
          color: #4f46e5;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border-radius: 6px;
          transition: background 0.2s;
        }

        .short-link:hover {
          background: #eef2ff;
          text-decoration: underline;
        }

        /* Badge Styles */
        .badge {
          padding: 4px 10px;
          border-radius: 99px;
          font-size: 0.75rem;
          font-weight: 700;
          display: inline-block;
        }

        .badge-blue { background: #eef2ff; color: #4f46e5; }
        .badge-green { background: #f0fdf4; color: #166534; }
        .badge-red { background: #fef2f2; color: #991b1b; }

        /* Action Buttons */
        .action-group {
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        .btn-action {
          border: none;
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
        }

        .btn-analytics { color: #6366f1; }
        .btn-analytics:hover { background: #eef2ff; }
        
        .btn-qr { color: #8b5cf6; }
        .btn-qr:hover { background: #f5f3ff; }

        .btn-delete { color: #ef4444; }
        .btn-delete:hover { background: #fef2f2; }

        .empty-state {
          padding: 60px 24px;
          text-align: center;
          color: #94a3b8;
        }

        .original-url-cell {
          max-width: 200px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          color: #64748b;
        }
      `}</style>

      <div className="table-container">
        <div className="responsive-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Short URL</th>
                <th>Original URL</th>
                <th style={{ textAlign: 'center' }}>Clicks</th>
                <th style={{ textAlign: 'center' }}>Status</th>
                <th style={{ textAlign: 'center' }}>Expires</th>
                <th style={{ textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {urls.map((url) => (
                <tr key={url.id}>
                  <td>
                    <a
                      href={url.shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="short-link"
                    >
                      {url.shortCode} <FiExternalLink size={12} />
                    </a>
                  </td>
                  <td>
                    <div className="original-url-cell" title={url.originalUrl}>
                      {url.originalUrl}
                    </div>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <span className="badge badge-blue">{url.clickCount}</span>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={`badge ${url.active ? 'badge-green' : 'badge-red'}`}>
                      {url.active ? 'Active' : 'Expired'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center', color: '#64748b', fontSize: '0.8rem' }}>
                    {new Date(url.expiresAt).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="action-group">
                      <Link
                        to={`/analytics/${url.shortCode}`}
                        className="btn-action btn-analytics"
                        title="View Analytics"
                      >
                        <FiBarChart2 size={18} />
                      </Link>
                      <button
                        onClick={() => onShowQr(url.shortCode)}
                        className="btn-action btn-qr"
                        title="QR Code"
                      >
                        <BsQrCode size={18} />
                      </button>
                      <button
                        onClick={() => onDelete(url.id)}
                        className="btn-action btn-delete"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {urls.length === 0 && (
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📂</div>
            <p style={{ fontWeight: 600, color: '#475569', margin: 0 }}>No URLs found</p>
            <p style={{ fontSize: '0.875rem' }}>Start by shortening a link on the home page.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default UrlTable;