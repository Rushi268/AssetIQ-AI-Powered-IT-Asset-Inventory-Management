// pages/RequestQueue.jsx
// Admin view: all asset requests, with Approve/Reject actions.
// Approving a request means picking one specific available asset (of the
// requested category) to hand to the employee.

import { useState, useEffect } from 'react';
import { getAllRequests, approveRequest, rejectRequest } from '../services/requestService';
import { getAssets } from '../services/assetService';
import StatusBadge from '../components/StatusBadge';
import Button from '../components/Button';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { ClipboardList, Check, X, CheckCircle2 } from 'lucide-react';

function RequestQueue() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Which request is currently being approved (opens the asset-picker modal)
  const [approvingRequest, setApprovingRequest] = useState(null);
  const [availableAssets, setAvailableAssets] = useState([]);
  const [selectedAssetId, setSelectedAssetId] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const data = await getAllRequests();
      setRequests(data);
    } catch (err) {
      console.error('Failed to load requests', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const openApproveModal = async (request) => {
    setApprovingRequest(request);
    setSelectedAssetId('');
    // Only show assets that are the right category AND currently available
    const data = await getAssets({ category: request.category, status: 'Available', limit: 50 });
    setAvailableAssets(data.assets);
  };

  const handleApprove = async () => {
    if (!selectedAssetId) return;
    setSaving(true);
    try {
      await approveRequest(approvingRequest._id, selectedAssetId);
      setApprovingRequest(null);
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve request');
    } finally {
      setSaving(false);
    }
  };

  const handleReject = async (request) => {
    const note = window.prompt('Optional note for the employee (why this was rejected):', '');
    if (note === null) return; // user clicked Cancel

    try {
      await rejectRequest(request._id, note);
      fetchRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reject request');
    }
  };

  return (
    <div>
      <PageHeader icon={ClipboardList} title="Asset Requests" />

      {loading ? (
        <Loader label="Loading requests..." />
      ) : requests.length === 0 ? (
        <p className="text-gray-500 text-sm py-8 text-center">No requests yet.</p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
          {requests.map((req) => (
            <div key={req._id} className="px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {req.requestedBy?.name} · {req.category}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{req.reason}</p>
                {req.status === 'Rejected' && req.adminNote && (
                  <p className="text-xs text-red-500 mt-0.5">Note: {req.adminNote}</p>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <StatusBadge status={req.status} />
                {req.status === 'Pending' && (
                  <>
                    <button
                      onClick={() => openApproveModal(req)}
                      className="inline-flex items-center gap-1 text-sm text-green-600 hover:underline"
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2} /> Approve
                    </button>
                    <button
                      onClick={() => handleReject(req)}
                      className="inline-flex items-center gap-1 text-sm text-red-600 hover:underline"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={2} /> Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Approve modal - pick which available asset to assign */}
      {approvingRequest && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
          onClick={(e) => { if (e.target === e.currentTarget) setApprovingRequest(null); }}
        >
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Approve Request</h2>
            <p className="text-sm text-gray-500 mb-4">
              Select an available "{approvingRequest.category}" to assign to {approvingRequest.requestedBy?.name}.
            </p>

            {availableAssets.length === 0 ? (
              <p className="text-sm text-yellow-600 bg-yellow-50 border border-yellow-100 rounded-lg px-3 py-2 mb-4">
                No available assets in this category right now.
              </p>
            ) : (
              <select
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select an asset...</option>
                {availableAssets.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.name} ({a.serialNumber})
                  </option>
                ))}
              </select>
            )}

            <div className="flex gap-3">
              <Button onClick={handleApprove} loading={saving} icon={CheckCircle2}>
                Confirm Approval
              </Button>
              <button
                onClick={() => setApprovingRequest(null)}
                className="w-full py-2 px-4 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RequestQueue;
