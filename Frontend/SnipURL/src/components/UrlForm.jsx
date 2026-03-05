import React, { useState } from 'react';
import { shortenUrl } from '../services/api';
import toast from 'react-hot-toast';

const UrlForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    originalUrl: '',
    customAlias: '',
    expiryDays: 30,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // const response = await fetch("http://localhost:8080/api/urls/shorten",
      //   {
      //     method: "POST",
      //     headers: {'content-Type': 'application/json'},
      //     body: JSON.stringify(formData)
      //   });

      //   console.log(formData);
        
      //   const data = await response.json();

      //   console.log(data);
        
      const response = await shortenUrl({

        originalUrl: formData.originalUrl,
        customAlias: formData.customAlias || null,
        expiryDays: formData.expiryDays,

      });

      toast.success('URL shortened successfully! 🎉');
      onSuccess(response.data);
      setFormData({ originalUrl: '', customAlias: '', expiryDays: 30 });
      

    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .form-card {
          width: 100%;
          background: #ffffff;
          border-radius: 24px;
          padding: 32px;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
          border: 1px solid #f1f5f9;
          max-width: 600px;
          margin: 0 auto;
        }

        .form-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: #475569;
          margin-bottom: 8px;
        }

        .input-field {
          width: 100%;
          padding: 12px 16px;
          border-radius: 12px;
          border: 2px solid #e2e8f0;
          background: #f8fafc;
          font-size: 1rem;
          transition: all 0.2s ease;
          outline: none;
          box-sizing: border-box;
        }

        .input-field:focus {
          border-color: #4f46e5;
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
        }

        .row {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .col-flex { flex: 2; min-width: 200px; }
        .col-fixed { flex: 1; min-width: 120px; }

        .submit-btn {
          width: 100%;
          background: #4f46e5;
          color: white;
          padding: 14px;
          border: none;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
        }

        .submit-btn:hover:not(:disabled) {
          background: #4338ca;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          background: #94a3b8;
        }

        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }

        .loading-text {
          animation: pulse 1.5s infinite;
        }
      `}</style>

      <form onSubmit={handleSubmit} className="form-card">
        <h2 className="form-title">
          <span>🔗</span> Shorten Your URL
        </h2>

        {/* Original URL */}
        <div className="input-group">
          <label className="label">Paste your long URL</label>
          <input
            type="url"
            required
            placeholder="https://example.com/very/long/url..."
            value={formData.originalUrl}
            onChange={(e) => setFormData({ ...formData, originalUrl: e.target.value })}
            className="input-field"
          />
        </div>

        {/* Custom Alias & Expiry Row */}
        <div className="row">
          <div className="input-group col-flex">
            <label className="label">Custom Alias (optional)</label>
            <input
              type="text"
              placeholder="e.g. summer-sale"
              value={formData.customAlias}
              onChange={(e) => setFormData({ ...formData, customAlias: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="input-group col-fixed">
            <label className="label">Expires (days)</label>
            <input
              type="number"
              min="1"
              max="365"
              value={formData.expiryDays}
              onChange={(e) => setFormData({ ...formData, expiryDays: parseInt(e.target.value) })}
              className="input-field"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? (
            <span className="loading-text">Shortening...</span>
          ) : (
            <>
              <span>✂️</span> Shorten URL
            </>
          )}
        </button>
      </form>
    </>
  );
};

export default UrlForm;