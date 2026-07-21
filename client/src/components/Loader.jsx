// components/Loader.jsx
// A small spinner used everywhere something is loading, instead of
// repeating plain "Loading..." text across every page.

import { Loader2 } from 'lucide-react';

function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-gray-400">
      <Loader2 className="w-6 h-6 text-blue-600 animate-spin" strokeWidth={2} />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export default Loader;
