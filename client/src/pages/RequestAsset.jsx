// pages/RequestAsset.jsx
// Employee view: submit a new asset request, and see the status of past ones.

import { useState, useEffect } from 'react';
import { createRequest, getMyRequests } from '../services/requestService';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { ClipboardList, Send } from 'lucide-react';

const CATEGORY_OPTIONS = ['Laptop', 'Monitor', 'Keyboard', 'Mouse', 'Phone', 'Printer', 'Other'];

function RequestAsset() {
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [myRequests, setMyRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);

  const fetchMyRequests = async () => {
    try {
      const data = await getMyRequests();
      setMyRequests(data);
    } catch (err) {
      console.error('Failed to load requests', err);
    } finally {
      setLoadingRequests(false);
    }
  };

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await createRequest({ category, reason });
      setSuccess('Request submitted! An admin will review it shortly.');
      setReason('');
      fetchMyRequests();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl">
      <PageHeader icon={ClipboardList} title="Request an Asset" />

      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 text-sm text-green-600 bg-green-50 border border-green-100 rounded-lg px-3 py-2">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Why do you need this asset?"
              required
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <Button type="submit" loading={loading} fullWidth={false} icon={Send}>
            Submit Request
          </Button>
        </form>
      </div>

      <h2 className="text-sm font-medium text-gray-700 mb-3">My Requests</h2>

      {loadingRequests ? (
        <Loader />
      ) : myRequests.length === 0 ? (
        <p className="text-gray-500 text-sm">You haven't requested any assets yet.</p>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-100">
          {myRequests.map((req) => (
            <div key={req._id} className="px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-800">{req.category}</p>
                <p className="text-xs text-gray-500">{req.reason}</p>
                {req.status === 'Rejected' && req.adminNote && (
                  <p className="text-xs text-red-500 mt-0.5">Note: {req.adminNote}</p>
                )}
              </div>
              <StatusBadge status={req.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RequestAsset;
