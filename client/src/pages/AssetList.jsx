// pages/AssetList.jsx
// The main admin page for viewing and managing all assets.

import { useState, useEffect, useCallback } from 'react';
import { getAssets, createAsset, updateAsset, deleteAsset } from '../services/assetService';
import AssetTable from '../components/AssetTable';
import AssetForm from '../components/AssetForm';
import Button from '../components/Button';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { Boxes, Plus, Search } from 'lucide-react';

const STATUS_OPTIONS = ['Available', 'Assigned', 'Under Maintenance', 'Retired'];
const CATEGORY_OPTIONS = ['Laptop', 'Monitor', 'Keyboard', 'Mouse', 'Phone', 'Printer', 'Other'];

function AssetList() {
  const [assets, setAssets] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null); // null = "add" mode

  // useCallback so this function has a stable identity for the useEffect below
  const fetchAssets = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAssets({ search, status, category, page, limit: 10 });
      setAssets(data.assets);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error('Failed to load assets', err);
    } finally {
      setLoading(false);
    }
  }, [search, status, category, page]);

  useEffect(() => {
    fetchAssets();
  }, [fetchAssets]);

  const handleAddClick = () => {
    setEditingAsset(null);
    setShowForm(true);
  };

  const handleEditClick = (asset) => {
    setEditingAsset(asset);
    setShowForm(true);
  };

  const handleSave = async (formData) => {
    if (editingAsset) {
      await updateAsset(editingAsset._id, formData);
    } else {
      await createAsset(formData);
    }
    setShowForm(false);
    fetchAssets();
  };

  const handleDelete = async (asset) => {
    const confirmed = window.confirm(`Delete "${asset.name}"? This cannot be undone.`);
    if (!confirmed) return;

    await deleteAsset(asset._id);
    fetchAssets();
  };

  return (
    <div>
      <PageHeader
        icon={Boxes}
        title="Assets"
        action={
          <Button fullWidth={false} onClick={handleAddClick} icon={Plus}>
            Add Asset
          </Button>
        }
      />

      {/* Search + Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" strokeWidth={1.8} />
          <input
            type="text"
            placeholder="Search by name or serial number"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>
          {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {loading ? (
        <Loader label="Loading assets..." />
      ) : (
        <>
          <AssetTable assets={assets} onEdit={handleEditClick} onDelete={handleDelete} />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-sm ${
                    p === page ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {showForm && (
        <AssetForm asset={editingAsset} onClose={() => setShowForm(false)} onSave={handleSave} />
      )}
    </div>
  );
}

export default AssetList;
