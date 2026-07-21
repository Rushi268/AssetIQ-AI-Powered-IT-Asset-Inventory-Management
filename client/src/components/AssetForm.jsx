// components/AssetForm.jsx
//
// A modal form used for both creating a new asset and editing an
// existing one. If "asset" is passed in, the form starts pre-filled
// and calls onSave in "edit mode"; otherwise it's a blank "create" form.

import { useState } from 'react';
import { Package, Check, ImagePlus, FileText } from 'lucide-react';
import Input from './Input';
import Button from './Button';

const CATEGORY_OPTIONS = ['Laptop', 'Monitor', 'Keyboard', 'Mouse', 'Phone', 'Printer', 'Other'];
const STATUS_OPTIONS = ['Available', 'Assigned', 'Under Maintenance', 'Retired'];

function AssetForm({ asset, onClose, onSave }) {
  const isEditMode = Boolean(asset);

  const [formData, setFormData] = useState({
    name: asset?.name || '',
    category: asset?.category || CATEGORY_OPTIONS[0],
    brand: asset?.brand || '',
    serialNumber: asset?.serialNumber || '',
    purchaseDate: asset?.purchaseDate?.slice(0, 10) || '',
    warrantyExpiry: asset?.warrantyExpiry?.slice(0, 10) || '',
    status: asset?.status || 'Available',
  });
  const [imageFile, setImageFile] = useState(null);
  const [invoiceFile, setInvoiceFile] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      // FormData is required here (instead of plain JSON) because we
      // might be sending files along with the text fields.
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => data.append(key, value));
      if (imageFile) data.append('image', imageFile);
      if (invoiceFile) data.append('invoice', invoiceFile);

      await onSave(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Package className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <h2 className="text-lg font-semibold text-gray-800">
            {isEditMode ? 'Edit Asset' : 'Add New Asset'}
          </h2>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <Input label="Asset Name" name="name" value={formData.name} onChange={handleChange} required />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <Input label="Brand" name="brand" value={formData.brand} onChange={handleChange} />
          <Input
            label="Serial Number"
            name="serialNumber"
            value={formData.serialNumber}
            onChange={handleChange}
            required
          />
          <Input
            label="Purchase Date"
            type="date"
            name="purchaseDate"
            value={formData.purchaseDate}
            onChange={handleChange}
          />
          <Input
            label="Warranty Expiry"
            type="date"
            name="warrantyExpiry"
            value={formData.warrantyExpiry}
            onChange={handleChange}
          />

          {isEditMode && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          <div className="mb-4">
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
              <ImagePlus className="w-4 h-4 text-gray-400" strokeWidth={1.8} /> Asset Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              className="text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:text-sm hover:file:bg-blue-100"
            />
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1.5">
              <FileText className="w-4 h-4 text-gray-400" strokeWidth={1.8} /> Invoice (optional, PDF/image)
            </label>
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => setInvoiceFile(e.target.files[0])}
              className="text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 file:text-sm hover:file:bg-blue-100"
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" loading={saving} icon={Check}>
              {isEditMode ? 'Save Changes' : 'Add Asset'}
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AssetForm;
