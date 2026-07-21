// components/Button.jsx
// A reusable button with a loading state and optional icon, used for
// every primary action in the app so styling stays consistent.

import { Loader2 } from 'lucide-react';

function Button({ children, type = 'button', onClick, loading = false, fullWidth = true, icon: Icon }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`${fullWidth ? 'w-full' : ''} inline-flex items-center justify-center gap-2
                  bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800
                  disabled:from-blue-300 disabled:to-blue-300 disabled:cursor-not-allowed
                  text-white font-medium py-2.5 px-4 rounded-xl shadow-sm shadow-blue-600/20
                  transition-all active:scale-[0.98]`}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        Icon && <Icon className="w-4 h-4" strokeWidth={2} />
      )}
      {loading ? 'Please wait...' : children}
    </button>
  );
}

export default Button;
