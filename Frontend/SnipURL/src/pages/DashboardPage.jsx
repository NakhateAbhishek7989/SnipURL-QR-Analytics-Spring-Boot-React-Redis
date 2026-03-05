import React, { useEffect, useState } from 'react';
import { getAllUrls, deleteUrl } from '../services/api';
import UrlTable from '../components/UrlTable';
import QrCodeModal from '../components/QrCodeModal';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qrCode, setQrCode] = useState(null);

  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    try {
      const response = await getAllUrls();
      setUrls(response.data);
    } catch (error) {
      toast.error('Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this URL?')) return;
    try {
      await deleteUrl(id);
      setUrls(urls.filter((u) => u.id !== id));
      toast.success('URL deleted!');
    } catch (error) {
      toast.error('Failed to delete URL');
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-500">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📊 Dashboard</h1>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-semibold">
          Total URLs: {urls.length}
        </div>
      </div>

      <UrlTable urls={urls} onDelete={handleDelete} onShowQr={setQrCode} />

      {qrCode && <QrCodeModal shortCode={qrCode} onClose={() => setQrCode(null)} />}
    </div>
  );
};

export default DashboardPage;