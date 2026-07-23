import Image from "next/image";

type TeamStandingPillProps = {
  name: string;
  flagUrl: string;
  points: number;
  probability: number;
};

export default function TeamStandingPill({
  name,
  flagUrl,
  points,
  probability,
}: TeamStandingPillProps) {
  return (
    <div className="
      flex w-full items-center
      rounded-full bg-[#d9d9d9]/10
      px-2 sm:px-3 md:px-4
      h-9 sm:h-10 md:h-12 lg:h-[3.2rem]
    ">

      {/* Flag */}
      <div className="
        flex shrink-0
        items-center justify-center
        overflow-hidden rounded-full
        ring-2 ring-white/10
        h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12
        -ml-2 sm:-ml-3 md:-ml-4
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
      <div className="flex flex-1 flex-col justify-center pl-2">

        {/* Name + stats */}
        <div className="flex items-center justify-between">

          {/* Name */}
          <span className="
            capitalize font-semibold text-white/90
            text-xs sm:text-sm md:text-base
          ">
            {name}
          </span>

          {/* Points + Probability */}
          <div className="
            flex items-center gap-1 sm:gap-2 text-white
            text-[10px] sm:text-xs md:text-sm
          ">
            <span className="font-semibold">
              {points} pts
            </span>

            <span className="opacity-60">|</span>

            <span className="font-semibold">
              {probability}%
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}