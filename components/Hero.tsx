import { Stars } from 'lucide-react';
import { groups } from '../constants/index';
import GroupDropdown from './ui/DropdownBtn';
import { useState } from 'react';
import TeamStandingPill from './ui/TeamStandingPill';
import UpcomingMatchCard, { MatchMeta } from './ui/UpcomingMatchCard';
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const teams = [
  {
    id: '1',
    name: 'Brazil',
    flag: 'https://flagcdn.com/br.svg',
    points: 8,
    probability: 87,
  },
  {
    id: '2',
    name: 'Argentina',
    flag: 'https://flagcdn.com/ar.svg',
    points: 9,
    probability: 92,
  },
  {
    id: '3',
    name: 'Germany',
    flag: 'https://flagcdn.com/de.svg',
    points: 7,
    probability: 76,
  },
  {
    id: '4',
    name: 'Portugal',
    flag: 'https://flagcdn.com/pt.svg',
    points: 5,
    probability: 68,
  },
  {
    id: '5',
    name: 'France',
    flag: 'https://flagcdn.com/fr.svg',
    points: 6,
    probability: 74,
  },
  {
    id: '6',
    name: 'Canada',
    flag: 'https://flagcdn.com/ca.svg',
    points: 6,
    probability: 74,
  },
];

const matchMeta: MatchMeta = {
  date: '13th June 2026',
  time: '14:00 UTC',
  leftTeam: {
    name: 'ARG',
    flag: 'https://flagcdn.com/ar.svg',
  },
  rightTeam: {
    name: 'FRA',
    flag: 'https://flagcdn.com/fr.svg',
  },
  stats: [
    { label: 'Argentina Win', value: '54%' },
    { label: 'Draw Chance', value: '22%' },
    { label: 'France Win', value: '24%' },
  ],
};

export default function Hero() {
  const [selectedGroup, setSelectedGroup] = useState<string>('A');
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('header, main > div', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.2,
        delay: 4.2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={heroRef}
      className="relative flex h-full w-full flex-1 flex-col rounded-[clamp(18px,1.4vw,30px)] bg-white/10 px-[clamp(14px,1.2vw,28px)] py-[clamp(12px,1vw,24px)] text-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop-blur-[48px]"
    >
      {/* heading / title */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-row items-center gap-3">
          <Stars className="shrink-0" />
          <h1 className="text-[clamp(0.875rem,1.2vw,1.25rem)] leading-tight font-semibold">
            AI Qualification Simulator
          </h1>
        </div>
        <GroupDropdown options={groups} value={selectedGroup} onChange={setSelectedGroup} />
      </header>

      <main className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-2">
        {/* Upcoming Matches */}
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-[clamp(0.875rem,1vw,1rem)]">Upcoming Matches</h2>
          <div className="my-1 flex flex-1 flex-col gap-3">
            <UpcomingMatchCard meta={matchMeta} />
            <UpcomingMatchCard meta={matchMeta} />
          </div>
        </div>
        {/* Simulated Standing */}
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-[clamp(0.875rem,1vw,1rem)]">Simulated Standing</h2>
          <div className="relative my-1 flex flex-1 flex-col gap-3 rounded-[clamp(18px,1.4vw,30px)] bg-[#d0d0d0]/16 p-3">
            {teams.map((team) => (
              <TeamStandingPill
                key={team.id}
                name={team.name}
                flagUrl={team.flag}
                points={team.points}
                probability={team.probability}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
