import {
  Calendar,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDownIcon,
  X,
  Info,
  Ticket,
  Plane,
  Bus,
  Train,
  Car,
  Bike,
  Ship,
  Download,
  Facebook,
  Twitter,
  Copy,
  Play,
  Check,
  Share,
} from 'lucide-react';

const icons = {
  Calendar,
  MapPin,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ChevronDownIcon,
  Info,
  Ticket,
  Plane,
  X,
  Bus,
  Train,
  Car,
  Bike,
  Ship,
  Boat: Ship,
  Shuttle: Bus,
  Download,
  Facebook,
  Twitter,
  Copy,
  Play,
  Check,
  Share,
};

type IconName = keyof typeof icons;

type IconProps = {
  name: IconName | string;
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
};

function normalizeName(name: string): keyof typeof icons {
  const clean = name.trim().replace(/\s+/g, '');
  const capitalized = clean.charAt(0).toUpperCase() + clean.slice(1);
  return capitalized as keyof typeof icons;
}

export function Icon({
  name,
  size = 24,
  strokeWidth = 2,
  color = 'currentColor',
  className = '',
}: IconProps) {
  const normalized = normalizeName(name);
  const LucideIcon = icons[normalized];
  if (!LucideIcon) {
    console.warn(`🚨 Icon "${String(name)}" not found in registry.`);
    return <span title={`Missing icon: ${name}`}>❓</span>;
  }

  return (
    <LucideIcon
      size={size}
      strokeWidth={strokeWidth}
      color={color}
      className={className}
      aria-hidden="true"
    />
  );
}
