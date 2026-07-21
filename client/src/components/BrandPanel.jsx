// components/BrandPanel.jsx
// The branded left-side panel shown alongside the Login/Register forms.
// Pulled into its own component so both pages share the exact same
// branding instead of duplicating this markup twice.

import { Boxes, Package, Users, BarChart3 } from 'lucide-react';

const features = [
  { icon: Package, title: 'Centralized Asset Tracking', desc: 'Every laptop, monitor, and device in one place.' },
  { icon: Users, title: 'Smooth Employee Allocation', desc: 'Request, approve, and assign assets in a few clicks.' },
  { icon: BarChart3, title: 'Maintenance & Analytics', desc: 'Track tickets and spot trends before they become problems.' },
];

function BrandPanel() {
  return (
    <div className="hidden lg:flex relative flex-col justify-between w-1/2 overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white p-12">
      {/* Decorative blurred shapes for visual depth */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 -left-16 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-10 w-40 h-40 bg-blue-300/10 rounded-full blur-2xl" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center ring-1 ring-white/20">
            <Boxes className="w-6 h-6" strokeWidth={1.8} />
          </div>
          <span className="text-xl font-semibold tracking-tight">AssetIQ</span>
        </div>
        <p className="text-blue-100 text-sm max-w-sm leading-relaxed">
          AssetIQ — the AI-powered IT Asset &amp; Inventory Management System.
          Track, assign, and maintain every device your organization owns,
          in one clean dashboard.
        </p>
      </div>

      <div className="relative z-10 space-y-6">
        {features.map((f) => (
          <div key={f.title} className="flex items-start gap-3">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-white/10 flex items-center justify-center ring-1 ring-white/10">
              <f.icon className="w-4.5 h-4.5" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-medium text-sm">{f.title}</p>
              <p className="text-blue-100 text-xs mt-0.5">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="relative z-10 text-blue-200 text-xs">AI-Powered IT Asset &amp; Inventory Management System</p>
    </div>
  );
}

export default BrandPanel;
