// pages/TicketBoard.jsx
// Admin view: all maintenance tickets, with the ability to update status
// and add resolution notes.

import { useState, useEffect } from 'react';
import { getAllTickets, updateTicketStatus } from '../services/ticketService';
import StatusBadge from '../components/StatusBadge';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { Wrench } from 'lucide-react';

const STATUS_OPTIONS = ['Open', 'In Progress', 'Resolved'];

function TicketBoard() {
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const data = await getAllTickets(statusFilter);
      setTickets(data);
    } catch (err) {
      console.error('Failed to load tickets', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (ticket, newStatus) => {
    let resolutionNotes = ticket.resolutionNotes;

    // Ask for resolution notes when marking a ticket resolved
    if (newStatus === 'Resolved') {
      resolutionNotes = window.prompt('Resolution notes (what was done to fix it):', '') || '';
    }

    try {
      await updateTicketStatus(ticket._id, { status: newStatus, resolutionNotes });
      fetchTickets();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update ticket');
    }
  };

  return (
    <div>
      <PageHeader
        icon={Wrench}
        title="Maintenance Tickets"
        action={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        }
      />

      {loading ? (
        <Loader label="Loading tickets..." />
      ) : tickets.length === 0 ? (
        <p className="text-gray-500 text-sm py-8 text-center">No tickets found.</p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
          {tickets.map((t) => (
            <div key={t._id} className="px-4 py-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {t.asset?.name} <span className="text-gray-400 font-normal">({t.asset?.serialNumber})</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Raised by {t.createdBy?.name} · {t.createdBy?.department}
                  </p>
                  <p className="text-sm text-gray-700 mt-2">{t.issueDescription}</p>
                  {t.resolutionNotes && (
                    <p className="text-xs text-green-600 mt-1">Resolution: {t.resolutionNotes}</p>
                  )}
                </div>

                <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                  <div className="flex gap-2">
                    <StatusBadge status={t.priority} />
                    <StatusBadge status={t.status} />
                  </div>
                  <select
                    value={t.status}
                    onChange={(e) => handleStatusChange(t, e.target.value)}
                    className="text-xs px-2 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TicketBoard;
