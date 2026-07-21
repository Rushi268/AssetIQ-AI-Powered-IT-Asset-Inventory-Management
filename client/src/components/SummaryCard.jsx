// components/SummaryCard.jsx
// A metric card used on the dashboard, with a colored icon badge and a
// subtle hover lift so the dashboard feels tactile rather than static.

function SummaryCard({ label, value, icon: Icon, tone = 'blue' }) {
  const toneStyles = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    amber: 'bg-amber-50 text-amber-600',
    red: 'bg-red-50 text-red-600',
    gray: 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-gray-500">{label}</p>
        {Icon && (
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${toneStyles[tone]}`}>
            <Icon className="w-4 h-4" strokeWidth={1.8} />
          </div>
        )}
      </div>
      <p className="text-2xl font-semibold text-gray-800">{value}</p>
    </div>
  );
}

export default SummaryCard;
