// components/StatusBadge.jsx
// Shows a status/priority as a small colored pill with a dot indicator,
// reused across assets, requests, tickets, and priority levels so the
// color language stays consistent everywhere in the app.

const statusStyles = {
  // Asset statuses
  Available: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  Assigned: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  'Under Maintenance': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  Retired: { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' },
  // Request statuses
  Pending: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  Approved: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  Rejected: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  // Ticket statuses
  Open: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  'In Progress': { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  Resolved: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  // Ticket priority
  Low: { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' },
  Medium: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  High: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
};

function StatusBadge({ status }) {
  const style = statusStyles[status] || { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}

export default StatusBadge;
