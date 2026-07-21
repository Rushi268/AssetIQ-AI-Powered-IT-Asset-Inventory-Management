// pages/EmployeeTickets.jsx
// Employee view: raise a maintenance ticket for one of their assets,
// and see the status of past tickets.

import { useState, useEffect } from 'react';
import { getAssets } from '../services/assetService';
import { createTicket, getMyTickets } from '../services/ticketService';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { Wrench, Send } from 'lucide-react';

const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

function EmployeeTickets() {
  const [myAssets, setMyAssets] = useState([]);
  const [assetId, setAssetId] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [tickets, setTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(true);

  const fetchTickets = async () => {
    try {
      const data = await getMyTickets();
      setTickets(data);
    } catch (err) {
      console.error('Failed to load tickets', err);
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    // Only assets assigned to this employee can have tickets raised against them
    // (the backend automatically scopes getAssets() this way for employees)
    getAssets().then((data) => setMyAssets(data.assets));
    fetchTickets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!assetId) {
      setError('Please select an asset');
      return;
    }

    setLoading(true);
    try {
      await createTicket({ assetId, issueDescription, priority });
      setSuccess('Ticket raised! An admin will review it shortly.');
      setIssueDescription('');
      fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl">
      <PageHeader icon={Wrench} title="Maintenance Tickets" />

      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        {myAssets.length === 0 ? (
          <p className="text-sm text-gray-500">
            You don't have any assets assigned yet, so there's nothing to raise a ticket for.
          </p>
        ) : (
          <>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Asset</label>
                <select
                  value={assetId}
                  onChange={(e) => setAssetId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select an asset...</option>
                  {myAssets.map((a) => (
                    <option key={a._id} value={a._id}>
                      {a.name} ({a.serialNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Issue Description</label>
                <textarea
                  value={issueDescription}
                  onChange={(e) => setIssueDescription(e.target.value)}
                  placeholder="What's wrong with the asset?"
                  required
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {PRIORITY_OPTIONS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <Button type="submit" loading={loading} fullWidth={false} icon={Send}>
                Raise Ticket
              </Button>
            </form>
          </>
        )}
      </div>

      <h2 className="text-sm font-medium text-gray-700 mb-3">My Tickets</h2>

      {loadingTickets ? (
        <Loader />
      ) : tickets.length === 0 ? (
        <p className="text-gray-500 text-sm">You haven't raised any tickets yet.</p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
          {tickets.map((t) => (
            <div key={t._id} className="px-4 py-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-gray-800">{t.asset?.name}</p>
                <div className="flex gap-2">
                  <StatusBadge status={t.priority} />
                  <StatusBadge status={t.status} />
                </div>
              </div>
              <p className="text-xs text-gray-500">{t.issueDescription}</p>
              {t.status === 'Resolved' && t.resolutionNotes && (
                <p className="text-xs text-green-600 mt-1">Resolution: {t.resolutionNotes}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeTickets;
