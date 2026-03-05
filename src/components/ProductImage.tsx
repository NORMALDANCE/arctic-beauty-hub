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
    <div className={`${gradientClass} rounded-lg flex flex-col items-center justify-center relative overflow-hidden ${className}`}>
      <Icon className="h-10 w-10 text-foreground/10 mb-2" />
      <span className="text-[10px] text-foreground/25 font-medium text-center px-6 line-clamp-1 tracking-wide uppercase">{name}</span>
    </div>
  );
}
