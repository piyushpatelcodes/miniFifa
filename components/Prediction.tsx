import { ChevronDown, Dot } from 'lucide-react';
import React, { useState } from 'react';
import GroupDropdown, { DropdownOption } from './ui/DropdownBtn';
import Image from 'next/image';
import TeamProgressPill from './ui/TeamProgressPill';
import { groups } from '../constants/index';

const teams = [
  {
    id: '1',
    name: 'Brazil',
    flag: 'https://flagcdn.com/br.svg',
    value: 87,
  },
  {
    id: '2',
    name: 'Argentina',
    flag: 'https://flagcdn.com/ar.svg',
    value: 92,
  },
  {
    id: '3',
    name: 'Germany',
    flag: 'https://flagcdn.com/de.svg',
    value: 74,
  },
  {
    id: '4',
    name: 'Portugal',
    flag: 'https://flagcdn.com/pt.svg',
    value: 68,
  },
  {
    id: '5',
    name: 'France',
    flag: 'https://flagcdn.com/fr.svg',
    value: 76,
  },
];

export default function Prediction() {
  const [selectedGroup, setSelectedGroup] = useState<string>('A');

  return (
    <div className="mt-8 flex flex-col gap-2">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[clamp(20px,1.3vw,30px)] font-semibold">AI Predictions</h2>

        <button className="group flex cursor-pointer items-center gap-[clamp(6px,0.5vw,12px)] rounded-full bg-gray-400/20 px-[clamp(12px,0.8vw,20px)] py-[clamp(6px,0.45vw,12px)] text-[clamp(11px,0.8vw,15px)] font-medium transition hover:bg-gray-400/30">
          See more
          <span className="rounded-full bg-white px-[clamp(6px,0.5vw,10px)] text-gray-500 duration-300 ease-in-out group-hover:translate-x-1 group-hover:text-black">
            ›
          </span>
        </button>
      </header>
      <main className="min-h-[120px] w-full rounded-2xl bg-[#d9d9d9]/10 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h1 className="font-medium capitalize">Qualification probability</h1>

            <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-gray-400/50 sm:text-sm">
              <Dot size={6} className="rounded-full bg-green-400 text-green-400" />
              <span>Updated 2 min ago</span>
            </p>
          </div>

          <GroupDropdown options={groups} value={selectedGroup} onChange={setSelectedGroup} />
        </div>
        {/* teams list */}
        <div className="relative mt-2 flex flex-col gap-3">
          {teams.map((team) => (
            <TeamProgressPill
              key={team.id}
              name={team.name}
              flagUrl={team.flag}
              value={team.value}
            />
          ))}{' '}
        </div>
      </main>
    </div>
  );
}
