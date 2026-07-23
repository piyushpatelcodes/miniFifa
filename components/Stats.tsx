import { Volleyball, FlagTriangleRight, ChartNoAxesCombined, ArrowUp, Gauge } from 'lucide-react';
import StatCard from './ui/StatCard';

export default function Stats() {
  return (
    <div className="mt-2 grid grid-cols-2 gap-2">
      <StatCard
        title="Matches"
        value={8}
        icon={FlagTriangleRight}
        subText="4 live"
        footer={<p className="mt-1 text-xs font-medium text-gray-400 sm:text-sm">4 upcoming</p>}
      />

      <StatCard
        title="Goals"
        value={23}
        icon={Volleyball}
        subText="goals"
        footer={
          <p className="mt-1 text-xs font-medium text-gray-400 lowercase sm:text-sm">
            <span className="text-green-400">2.9</span> per match
          </p>
        }
      />

      <StatCard
        title="upsets"
        value={2}
        icon={ChartNoAxesCombined}
        iconVariant="padded"
        subText="Upsets"
        footer={
          <div className="mt-1 flex items-center gap-2 text-xs font-medium  sm:text-sm">
            <div className="flex items-center gap-1 text-green-400">
              <ArrowUp size={15} />
              <span>30%</span>
            </div>
            <span className="text-gray-400">Win chances</span>
          </div>
        }
      />

         <StatCard
        title="High Press"
        value={9.4}
        icon={Gauge}
        subText="avg"
        footer={
          <p className="mt-1 text-xs font-medium text-gray-400  sm:text-sm">
            Press peak: <span className="text-green-400">6.1</span> 
          </p>
        }
      />


    </div>
  );
}
