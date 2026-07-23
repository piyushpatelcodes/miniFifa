import { Volleyball } from 'lucide-react';
import Image from 'next/image';

type Team = {
  name: string;
  flag: string;
};

type Stat = {
  label: string;
  value: string | number;
};

export type MatchMeta = {
  date: string;
  time: string;
  leftTeam: Team;
  rightTeam: Team;
  stats: Stat[];
};

type Props = {
  meta: MatchMeta;
  icon?: React.ReactNode;
};

export default function UpcomingMatchCard({ meta, icon }: Props) {
  return (
    <div className="
      rounded-[clamp(18px,1.4vw,30px)]
      bg-[#d0d0d0]/12
      p-3 sm:p-4 md:p-5
      text-white
    ">

      {/* Date */}
      <div className="
        mb-3 sm:mb-4
        flex items-center justify-center
        text-[10px] sm:text-xs
        text-white/80
      ">
        <p className="flex-1 text-right">{meta.date}</p>

        <div className="mx-2 sm:mx-3 flex items-center justify-center">
          {icon ?? <Volleyball size={15} className="text-white/60" />}
        </div>

        <p className="flex-1 text-left">{meta.time}</p>
      </div>

      {/* Teams */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4">

        {/* Left */}
        <div className="relative">
          <div className="
            absolute top-1/2 -left-2 sm:-left-3
            z-10 h-8 w-8 sm:h-10 sm:w-10
            -translate-y-1/2 overflow-hidden rounded-full
            ring-2 ring-white/10
          ">
            <Image
              src={meta.leftTeam.flag}
              width={40}
              height={40}
              alt={meta.leftTeam.name}
              className="h-full w-full object-cover"
              unoptimized
            />
          </div>

          <div className="
            flex h-8 sm:h-9
            items-center
            rounded-full bg-[#d9d9d9]/20
            pl-8 sm:pl-10 pr-3
          ">
            <span className="text-xs sm:text-sm font-semibold uppercase">
              {meta.leftTeam.name}
            </span>
          </div>
        </div>

        <span className="text-sm sm:text-base md:text-lg font-bold">
          VS
        </span>

        {/* Right */}
        <div className="relative">
          <div className="
            absolute top-1/2 -right-2 sm:-right-3
            z-10 h-8 w-8 sm:h-10 sm:w-10
            -translate-y-1/2 overflow-hidden rounded-full
            ring-2 ring-white/10
          ">
            <Image
              src={meta.rightTeam.flag}
              width={40}
              height={40}
              alt={meta.rightTeam.name}
              className="h-full w-full object-cover"
              unoptimized
            />
          </div>

          <div className="
            flex h-8 sm:h-9
            items-center
            rounded-full bg-[#d9d9d9]/20
            pr-8 sm:pr-10 pl-3
          ">
            <span className="text-xs sm:text-sm font-semibold uppercase">
              {meta.rightTeam.name}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="
        mt-2 sm:mt-3
        grid grid-cols-3 gap-1 sm:gap-2
        text-center
      ">
        {meta.stats.map((stat, i) => (
          <div
            key={i}
            className="
              flex flex-col items-center justify-center
              rounded-[clamp(18px,0.5vw,30px)]
              bg-gray-300/10
              p-2 sm:p-3
            "
          >
            <span className="
              w-full truncate
              text-[9px] sm:text-[10px]
              uppercase tracking-wider
              text-white/60
            ">
              {stat.label}
            </span>

            <span className="
              mt-1
              text-sm sm:text-lg
              font-semibold text-white
            ">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}