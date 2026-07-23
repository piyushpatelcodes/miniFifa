'use client';

import Image from 'next/image';
import MVPCard from './ui/MvpCard';
import { FileChartColumn, SquarePen, Plus, Bolt } from 'lucide-react';
import Stats from './Stats';
import Prediction from './Prediction';

export default function Leftsidebar({
  className = '',
}: {
  className?: string;
}) {
  const icons = [
    {
      icon: FileChartColumn,
      onClick: () => console.log('Analytics'),
    },
    {
      icon: SquarePen,
      onClick: () => console.log('Edit'),
    },
    {
      icon: Plus,
      onClick: () => console.log('Add'),
    },
    {
      icon: Bolt,
      onClick: () => console.log('Settings'),
    },
  ];

  const mvp = {
    firstName: 'Kylian',
    lastName: 'Mbappé',
    // firstName: 'Messi 10',
    // lastName: 'Aman V.',
    team: 'FRA',
    position: 'FWD',
    age: 19,
  };

  return (
    <aside
      className={`
        glass-panel
        relative
        flex
        h-auto
        flex-col
        shadow-xl
        text-white
        ${className}
      `}
    >
      {/* Logo */}
      <div
       data-fifa-header-logo

        className="
          relative
          aspect-[35/57]
          w-[clamp(42px,3.5vw,72px)]
        "
      >
        <Image
          src="/fifa-logo.png"
          alt="mini fifa logo"
          fill
          priority
          className="object-contain"
        />
      </div>

      {/* Icons */}
      <div
        className="
          absolute
          top-[clamp(12px,1vh,20px)]
          right-[clamp(12px,0.8vw,22px)]
          flex
          max-w-[calc(100%-60px)]
          flex-wrap
          items-center
          justify-end
          gap-[clamp(6px,0.5vw,12px)]
        "
      >
        {icons.map(({ icon: Icon, onClick }, index) => (
          <button
            key={index}
            onClick={onClick}
            className="
              flex
              items-center
              justify-center
              min-h-[44px]
              min-w-[44px]
              h-[clamp(36px,2.6vw,54px)]
              w-[clamp(36px,2.6vw,54px)]
              rounded-full
              bg-white/10
              transition
              hover:bg-white/20
            "
          >
            <Icon
              className="
                h-[clamp(16px,1.2vw,24px)]
                w-[clamp(16px,1.2vw,24px)]
                text-white
              "
            />
          </button>
        ))}
      </div>

      {/* Heading */}
      <div>
        <p
          className="
            mt-[clamp(20px,2.5vh,34px)]

            text-[clamp(11px,0.8vw,15px)]

            font-medium
            uppercase
            tracking-wide

            text-[#e1e2e3]
          "
        >
          Mini FIFA World Cup 2026
        </p>

        <h1
          className="
            mt-2

            text-[clamp(24px,1.5vw,38px)]

            font-semibold
            leading-tight

            text-[#fcfcfc]
          "
        >
          AI-Powered Dashboard
        </h1>

        <p
          className="
            mt-3

            text-[clamp(13px,0.85vw,18px)]
            leading-relaxed

            text-[#e0e0e0]
          "
        >
          Real-time analysis powered by artificial intelligence for the
          group stage of the world&apos;s biggest football tournament.
        </p>
      </div>

      {/* Divider */}
      <hr className="my-[clamp(18px,2.5vh,32px)] border-white/10" />

      {/* Overview */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-end gap-2">
          <h2
            className="
              text-[clamp(20px,1.3vw,30px)]
              font-semibold
            "
          >
            Overview
          </h2>

          <p
            className="
              mb-[2px]
              text-[clamp(11px,0.75vw,15px)]
              font-medium
              text-[#878080]
            "
          >
            Today
          </p>
        </div>

        <button
          className="
            group

            flex
            items-center

            gap-[clamp(6px,0.5vw,12px)]

            rounded-full
            bg-gray-400/20
            cursor-pointer

            px-[clamp(12px,0.8vw,20px)]
            py-[clamp(6px,0.45vw,12px)]

            text-[clamp(11px,0.8vw,15px)]
            font-medium

            transition
            hover:bg-gray-400/30
          "
        >
          View All

          <span
            className="
              rounded-full
              bg-white

              px-[clamp(6px,0.5vw,10px)]

              text-gray-500

              duration-300
              ease-in-out

              group-hover:translate-x-1
              group-hover:text-black
            "
          >
            ›
          </span>
        </button>
      </div>

      {/* MVP */}
      <MVPCard player={mvp} />

      {/* Stats */}
      <Stats  />

      {/* Ai Predictions or something else maybe. will think about it later */}
      <Prediction  />
    </aside>
  );
}