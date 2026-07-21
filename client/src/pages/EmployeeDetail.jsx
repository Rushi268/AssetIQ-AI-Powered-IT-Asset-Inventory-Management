// pages/EmployeeDetail.jsx
// Admin view: one employee's info + the assets currently assigned to them.

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Building2 } from 'lucide-react';
import { getEmployeeById } from '../services/userService';
import { getAssets } from '../services/assetService';
import StatusBadge from '../components/StatusBadge';
import CategoryIcon from '../components/CategoryIcon';
import Loader from '../components/Loader';

const getInitials = (name = '') =>
  name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();

function EmployeeDetail() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [employeeData, assetsData] = await Promise.all([
          getEmployeeById(id),
          getAssets({ assignedTo: id }),
        ]);
        setEmployee(employeeData);
        setAssets(assetsData.assets);
      } catch (err) {
        console.error('Failed to load employee', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <Loader />;
  if (!employee) return <p className="text-red-600 text-sm">Employee not found.</p>;

  return (
    <div className="max-w-2xl">
      <Link to="/admin/employees" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} /> Back to Employees
      </Link>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-lg font-semibold flex items-center justify-center shrink-0">
            {getInitials(employee.name)}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-800">{employee.name}</h1>
            <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
              <Mail className="w-3.5 h-3.5" strokeWidth={1.8} /> {employee.email}
            </p>
            <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
              <Building2 className="w-3.5 h-3.5" strokeWidth={1.8} /> {employee.department}
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-sm font-medium text-gray-700 mb-3">Assigned Assets ({assets.length})</h2>

      {assets.length === 0 ? (
        <p className="text-gray-500 text-sm">No assets currently assigned.</p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
          {assets.map((asset) => (
            <div key={asset._id} className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <CategoryIcon category={asset.category} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{asset.name}</p>
                  <p className="text-xs text-gray-500">{asset.serialNumber}</p>
                </div>
              </div>
              <StatusBadge status={asset.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeDetail;
