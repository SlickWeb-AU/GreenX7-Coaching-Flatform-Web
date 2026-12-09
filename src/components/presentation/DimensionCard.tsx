import { Gx7BadgeLogo, PurposeIcon } from '@/components/icons';
import {
  AREA_BADGE,
  AREA_BAR_COLORS,
  AREA_ICON_MAP,
  AREA_LIGHT_COLOR,
} from '@/constants/dashboard';
import { DASHBOARD_COLORS } from '@/constants/tokens';
import { cn } from '@/lib/utils';

export interface DimensionCardProps {
  area: string;
  label?: string;
  className?: string;
}

export function DimensionCard({ area, label, className }: DimensionCardProps) {
  const Icon = AREA_ICON_MAP[area] ?? PurposeIcon;
  const headerBg = AREA_BAR_COLORS[area] ?? 'bg-brand-green-2';
  const bodyBg = AREA_BADGE[area] ?? 'bg-neutral-grey-7';
  const iconColor = AREA_LIGHT_COLOR[area] ?? DASHBOARD_COLORS.neutral.whiteSolid;

  return (
    <div
      className={cn(
        'flex h-60 w-full flex-col overflow-hidden rounded-2xl shadow-lg transition-transform hover:scale-[1.02]',
        bodyBg,
        className,
      )}
    >
      <div
        className={cn(
          'relative flex h-20 shrink-0 flex-col justify-between px-3.5 pb-1 pt-2.5 text-white',
          headerBg,
        )}
      >
        <Gx7BadgeLogo
          width={30}
          height={29}
          className="pointer-events-none absolute right-2 top-2 text-white"
        />
        <span className="text-[10px] font-medium leading-none text-white/95">Battery Area</span>
        <span className="max-w-32 text-xl font-medium leading-none tracking-tight-2 text-white">
          {label ?? area}
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <div className={cn('flex h-24 w-24 items-center justify-center rounded-full', headerBg)}>
          <Icon size={48} color={iconColor} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
