// pages/AssetDetail.jsx
// Shows the full details of a single asset.

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, Calendar, ShieldCheck, User as UserIcon } from 'lucide-react';
import { getAssetById } from '../services/assetService';
import StatusBadge from '../components/StatusBadge';
import CategoryIcon from '../components/CategoryIcon';
import Loader from '../components/Loader';

function AssetDetail() {
  const { id } = useParams();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const data = await getAssetById(id);
        setAsset(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load asset');
      } finally {
        setLoading(false);
      }
    };
    fetchAsset();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <p className="text-red-600 text-sm">{error}</p>;
  if (!asset) return null;

  const formatDate = (date) => (date ? new Date(date).toLocaleDateString() : '—');
  const fileBaseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '');

  const isWarrantyExpired = asset.warrantyExpiry && new Date(asset.warrantyExpiry) < new Date();

  return (
    <div className="max-w-2xl">
      <Link to="/admin/assets" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} /> Back to Assets
      </Link>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-4">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <CategoryIcon category={asset.category} className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-800">{asset.name}</h1>
              <p className="text-sm text-gray-500">{asset.category}</p>
            </div>
          </div>
          <StatusBadge status={asset.status} />
        </div>

        {asset.imageUrl && (
          <img
            src={`${fileBaseUrl}${asset.imageUrl}`}
            alt={asset.name}
            className="w-full max-w-xs rounded-xl border border-gray-100 mb-5"
          />
        )}

        <dl className="grid grid-cols-2 gap-y-4 text-sm">
          <dt className="text-gray-500">Brand</dt>
          <dd className="text-gray-800">{asset.brand || '—'}</dd>

          <dt className="text-gray-500">Serial Number</dt>
          <dd className="text-gray-800 font-mono text-xs">{asset.serialNumber}</dd>

          <dt className="text-gray-500 flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Purchase Date</dt>
          <dd className="text-gray-800">{formatDate(asset.purchaseDate)}</dd>

          <dt className="text-gray-500 flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> Warranty Expiry</dt>
          <dd className={isWarrantyExpired ? 'text-red-600 font-medium' : 'text-gray-800'}>
            {formatDate(asset.warrantyExpiry)} {isWarrantyExpired && '(expired)'}
          </dd>

          <dt className="text-gray-500 flex items-center gap-1.5"><UserIcon className="w-3.5 h-3.5" /> Assigned To</dt>
          <dd className="text-gray-800">
            {asset.assignedTo ? `${asset.assignedTo.name} (${asset.assignedTo.department})` : 'Unassigned'}
          </dd>
        </dl>

        {asset.invoiceUrl && (
          <a
            href={`${fileBaseUrl}${asset.invoiceUrl}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 mt-5 text-sm text-blue-600 hover:underline"
          >
            <FileText className="w-4 h-4" strokeWidth={1.8} /> View Invoice
          </a>
        )}
      </div>
    </div>
  );
}

export default AssetDetail;
