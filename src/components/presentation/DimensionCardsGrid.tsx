import { DimensionCard } from '@/components/presentation/DimensionCard';
import { ORBIT_ITEMS } from '@/constants/presentation';
import { cn } from '@/lib/utils';

export function DimensionCardsGrid({ className }: { className?: string }) {
  return (
    <div className={cn('grid w-[708px] flex-shrink-0 grid-cols-4 gap-2', className)}>
      {ORBIT_ITEMS.map((item) => (
        <DimensionCard key={item.key} area={item.key} label={item.label} />
      ))}
    </div>
  );
}
