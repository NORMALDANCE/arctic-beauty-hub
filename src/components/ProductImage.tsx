import { Shield, Sparkles, Eye, Droplets, Moon, Waves, Gift, Snowflake, Wind, Flame, FlaskConical } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield, Sparkles, Eye, Droplets, Moon, Waves, Gift, Snowflake, Wind, Flame, FlaskConical,
};

interface ProductImageProps {
  gradientClass: string;
  icon: string;
  name: string;
  className?: string;
}

export default function ProductImage({ gradientClass, icon, name, className = '' }: ProductImageProps) {
  const Icon = iconMap[icon] || Droplets;
  return (
    <div className={`${gradientClass} rounded-2xl flex flex-col items-center justify-center relative overflow-hidden ${className}`}>
      <Icon className="h-12 w-12 text-foreground/20 mb-2" />
      <span className="text-xs text-foreground/30 font-medium text-center px-4 line-clamp-1">{name}</span>
    </div>
  );
}
