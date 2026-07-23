'use client';

import Image from 'next/image';
import { Dot } from 'lucide-react';
import { getTeamFlag } from '../../helper/index';

type Mvp = {
  firstName: string;
  lastName: string;
  team?: string;
  position?: string;
  age?: number;
  score?: number;
  image?: string;
};

type MvpCardProps = {
  player: Mvp;
};

export default function MvpCard({ player }: MvpCardProps) {
  return (
    <div
      className="
        relative
        mt-[clamp(10px,1vw,20px)]
        h-[clamp(180px,9.5vw,280px)]
        w-full
      "
    >
      {/* Background */}
      <div
        className="
          absolute
          inset-0
          overflow-hidden
          rounded-[clamp(14px,0.9vw,24px)]
        "
      >
        <Image
          src="/dull-star.jpg"
          alt="MVP card background"
          fill
          className="rotate-180 object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-pink-700 mix-blend-soft-light" />
      </div>

      {/* Score */}
      <div
        className="
          absolute
          top-0
          right-[clamp(10px,0.8vw,20px)]
          z-20
          flex
          flex-col
          items-center
          rounded-b-[clamp(8px,0.5vw,16px)]
          bg-[#e1e1e1]/70
          px-[clamp(6px,0.3vw,10px)]
          py-[clamp(8px,0.5vw,14px)]
          backdrop-blur-sm
          text-white
        "
      >
        <p
          className="
            text-[clamp(9px,0.6vw,12px)]
            uppercase
            tracking-wider
            text-white/70
          "
        >
          Score
        </p>

        <p
          className="
            text-[clamp(24px,1.6vw,40px)]
            leading-none
            font-semibold
          "
        >
          {player.score ?? 92}
        </p>
      </div>

      {/* Player Image */}
      <div
        className="
          absolute
          bottom-0
          right-[clamp(20px,0vw,60px)]
        "
      >
        <Image
          src="/player-fr-copy.png"
          width={220}
          height={220}
          alt="player-pic"
          className="
            h-[clamp(180px,11vw,320px)]
            w-auto
            object-contain
          "
        />
      </div>

      {/* Content */}
      <div
        className="
          absolute
          z-20
          flex
          h-full
          flex-col
          justify-between
          p-[clamp(12px,0.8vw,22px)]
          text-white
        "
      >
        <h3
          className="
            text-[clamp(14px,0.97vw,20px)]
            font-medium
            tracking-tight
          "
        >
          MVP Of The Day
        </h3>

        <div className="leading-none">
          <p
            className="
              text-[clamp(24px,1.6vw,36px)]
              font-light
              tracking-tight
            "
          >
            {player.firstName}
          </p>

          <p
            className="
              text-[clamp(32px,2vw,48px)]
              font-semibold
              tracking-tight
            "
          >
            {player.lastName}
          </p>

          {/* Details */}
          <div
            className="
              mt-[clamp(6px,0.3vw,10px)]
              flex
              items-center
              gap-[clamp(8px,0.6vw,16px)]
              text-[clamp(11px,0.84vw,16px)]
              font-light
              uppercase
              tracking-tight
            "
          >
            <span className="flex items-center gap-1">
              <Image
                src={getTeamFlag(player.team?.toUpperCase() ?? 'FR')}
                width={18}
                height={12}
                alt="Flag"
                className="
                  h-[clamp(10px,0.8vw,16px)]
                  w-auto
                "
              />
              {player.team ?? 'FRA'}
            </span>

            <span className="flex items-center gap-1">
              <Dot
                className="
                  h-[clamp(8px,0.35vw,12px)]
                  w-[clamp(8px,0.35vw,12px)]
                  rounded-full
                  bg-white
                "
              />
              {player.position ?? 'LW'}
            </span>

            <span>
              Age <span className="font-semibold">{player.age ?? 25}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}