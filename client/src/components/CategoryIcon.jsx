// components/CategoryIcon.jsx
// Maps each asset category to a matching icon, used wherever a category
// appears (asset table, detail page, ticket form) so assets feel visually
// distinct at a glance instead of being plain text rows.

import { Laptop, Monitor, Keyboard, Mouse, Smartphone, Printer, Box } from 'lucide-react';

const iconMap = {
  Laptop,
  Monitor,
  Keyboard,
  Mouse,
  Phone: Smartphone,
  Printer,
};

function CategoryIcon({ category, className = 'w-4 h-4' }) {
  const Icon = iconMap[category] || Box; // fallback icon for "Other" or unknown categories
  return <Icon className={className} strokeWidth={1.8} />;
}

export default CategoryIcon;
