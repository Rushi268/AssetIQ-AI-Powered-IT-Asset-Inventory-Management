// pages/EmployeeDashboard.jsx
// Employee's "My Assets" page - shows only the assets assigned to them.
// The backend automatically scopes this (see assetController.getAssets),
// so no special params are needed here.

import { useState, useEffect } from 'react';
import { PackageOpen } from 'lucide-react';
import { getAssets } from '../services/assetService';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import CategoryIcon from '../components/CategoryIcon';
import Loader from '../components/Loader';

function EmployeeDashboard() {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyAssets = async () => {
      try {
        const data = await getAssets();
        setAssets(data.assets);
      } catch (err) {
        console.error('Failed to load assets', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyAssets();
  }, []);

  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 mb-6 text-white">
        <h1 className="text-xl font-semibold">Hi {user?.name?.split(' ')[0]} 👋</h1>
        <p className="text-blue-100 text-sm mt-1">Here's the equipment currently assigned to you.</p>
      </div>

      {loading ? (
        <Loader label="Loading your assets..." />
      ) : assets.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-16 text-gray-400 bg-white rounded-2xl border border-gray-100">
          <PackageOpen className="w-10 h-10" strokeWidth={1.5} />
          <p className="text-sm">No assets assigned to you yet.</p>
          <p className="text-xs">Head to "Request Asset" to ask for one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assets.map((asset) => (
            <div
              key={asset._id}
              className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <CategoryIcon category={asset.category} className="w-5 h-5 text-blue-600" />
                </div>
                <StatusBadge status={asset.status} />
              </div>
              <h3 className="font-medium text-gray-800">{asset.name}</h3>
              <p className="text-sm text-gray-500">{asset.category}</p>
              <p className="text-xs text-gray-400 mt-1">{asset.serialNumber}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeDashboard;
