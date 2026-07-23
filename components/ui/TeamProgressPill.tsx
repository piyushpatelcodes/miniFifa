import Image from "next/image";

type TeamProgressPillProps = {
  name: string;
  flagUrl: string;
  value: number; // 0 - 100
};

export default function TeamProgressPill({
  name,
  flagUrl,
  value,
}: TeamProgressPillProps) {
  return (
    <div className="flex h-[clamp(36px,3.2vw,48px)] w-full min-w-0 items-center rounded-full bg-[#d9d9d9]/20 px-3">
      {/* Flag */}
      <div className="
             flex shrink-0
             items-center justify-center
             overflow-hidden rounded-full
             ring-2 ring-white/10
             h-8 w-8 sm:h-9 sm:w-9  lg:h-10 lg:w-10 xl:w-12 xl:h-12
             -ml-2 sm:-ml-3 md:-ml-4 mr-4
           ">
             <Image
               src={flagUrl}
               width={48}
               height={48}
               alt={name}
               className="h-full w-full object-cover"
             />
           </div>
      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        {/* Name + % */}
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[clamp(11px,0.9vw,16px)] font-semibold text-white/90 capitalize">
            {name}
          </span>

          <span className="shrink-0 text-[clamp(10px,0.8vw,14px)] font-semibold text-green-400">
            {value}%
          </span>
        </div>

        {/* Progress */}
        <div className="mt-[clamp(3px,0.3vw,6px)] h-[clamp(3px,0.35vw,5px)] w-full rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-green-400 transition-all duration-500"
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    </div>
  );
}
