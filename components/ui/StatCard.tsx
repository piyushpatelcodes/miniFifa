import type { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconVariant?: 'plain' | 'padded';
  subText?: string;
  footer?: ReactNode;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  iconVariant = 'plain',
  subText,
  footer,
}: StatCardProps) {
  return (
    <div className="min-h-[120px] w-full rounded-2xl bg-[#d9d9d9]/10 p-4">
      <header className="flex items-center justify-between">
        <h1 className="text-sm font-medium text-white/90 capitalize sm:text-base">{title}</h1>
        <div className={iconVariant === 'padded' ? 'rounded-sm text-black/40 p-1 bg-stone-400 ' : 'text-[#c4c4c5]'}>
          <Icon  size={iconVariant === "padded" ? 20 : 24} />
        </div>
      </header>

      <main className="mt-2 flex items-end gap-2">
        <p className="text-[clamp(2rem,5vw,3.5rem)] leading-none font-bold text-white">{value}</p>

        {subText && (
          <p className="mb-1 text-xs font-medium text-gray-200  sm:text-sm">{subText}</p>
        )}
      </main>

      {footer}
    </div>
  );
}
