import {
  Calendar,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const icons = {
  Calendar,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
};

type IconProps = {
  name: keyof typeof icons;
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
};

export function Icon({
  name,
  size = 24,
  strokeWidth = 2,
  color = 'currentColor',
  className = '',
}: IconProps) {
  const LucideIcon = icons[name];
  if (!LucideIcon) {
    console.warn(`Icon "${name}" not found in registry.`);
    return null;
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
