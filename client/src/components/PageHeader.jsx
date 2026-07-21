// components/PageHeader.jsx
// A consistent icon + title header used at the top of every list/management
// page, so the app has one visual pattern instead of five slightly different
// headers.

function PageHeader({ icon: Icon, title, action }) {
  return (
    <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <Icon className="w-5 h-5 text-blue-600" strokeWidth={2} />
        </div>
        <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      </div>
      {action}
    </div>
  );
}

export default PageHeader;
