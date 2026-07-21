// components/AssetTable.jsx
// A table that displays a list of assets, with a category icon badge per
// row so different asset types are visually distinguishable at a glance.

import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import CategoryIcon from './CategoryIcon';

function AssetTable({ assets, onEdit, onDelete }) {
  if (assets.length === 0) {
    return <p className="text-gray-500 text-sm py-8 text-center">No assets found.</p>;
  }

  return (
    <div className="overflow-x-auto bg-white rounded-2xl border border-gray-100">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Serial Number</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Assigned To</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={asset._id} className="border-t border-gray-100 hover:bg-blue-50/40 transition-colors">
              <td className="px-4 py-3">
                <Link to={`/admin/assets/${asset._id}`} className="flex items-center gap-2.5 group">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <CategoryIcon category={asset.category} className="w-4 h-4" />
                  </div>
                  <span className="text-gray-800 font-medium group-hover:text-blue-600">{asset.name}</span>
                </Link>
              </td>
              <td className="px-4 py-3 text-gray-600">{asset.category}</td>
              <td className="px-4 py-3 text-gray-600">{asset.serialNumber}</td>
              <td className="px-4 py-3">
                <StatusBadge status={asset.status} />
              </td>
              <td className="px-4 py-3 text-gray-600">{asset.assignedTo?.name || '—'}</td>
              <td className="px-4 py-3 text-right">
                <div className="flex justify-end gap-1">
                  <button
                    onClick={() => onEdit(asset)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    aria-label="Edit"
                  >
                    <Pencil className="w-4 h-4" strokeWidth={1.8} />
                  </button>
                  <button
                    onClick={() => onDelete(asset)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.8} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AssetTable;
