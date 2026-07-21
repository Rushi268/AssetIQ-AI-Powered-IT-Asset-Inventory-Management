// components/Input.jsx
// A reusable labeled input field, used across all forms in the app.
// Supports an optional leading icon (e.g. an envelope on the email field)
// for a more polished, modern form look.

function Input({ label, type = 'text', value, onChange, name, placeholder, required = false, icon: Icon }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" strokeWidth={1.8} />
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full ${Icon ? 'pl-10' : 'pl-3'} pr-3 py-2.5 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400
                     text-gray-800 placeholder-gray-400 transition-shadow`}
        />
      </div>
    </div>
  );
}

export default Input;
