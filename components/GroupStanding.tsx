import { useState } from 'react';
import GroupDropdown from './ui/DropdownBtn';
import { groups } from '../constants';
import Image from 'next/image';
const standings = [
  {
    rank: 1,
    team: 'Argentina',
    flagCode: 'ar',
    wins: 8,
    draws: 1,
    losses: 1,
    points: 25,
  },
  {
    rank: 2,
    team: 'France',
    flagCode: 'fr',
    wins: 7,
    draws: 2,
    losses: 1,
    points: 23,
  },
  {
    rank: 3,
    team: 'Brazil',
    flagCode: 'br',
    wins: 6,
    draws: 2,
    losses: 2,
    points: 20,
  },
  {
    rank: 4,
    team: 'Italy',
    flagCode: 'it',
    wins: 6,
    draws: 1,
    losses: 3,
    points: 19,
  },
  {
    rank: 5,
    team: 'Poland',
    flagCode: 'pl',
    wins: 5,
    draws: 3,
    losses: 2,
    points: 18,
  },
  {
    rank: 6,
    team: 'USA',
    flagCode: 'us',
    wins: 5,
    draws: 2,
    losses: 3,
    points: 17,
  },
  {
    rank: 7,
    team: 'Japan',
    flagCode: 'jp',
    wins: 4,
    draws: 3,
    losses: 3,
    points: 15,
  },
  {
    rank: 8,
    team: 'Germany',
    flagCode: 'de',
    wins: 4,
    draws: 2,
    losses: 4,
    points: 14,
  },
  {
    rank: 9,
    team: 'Canada',
    flagCode: 'ca',
    wins: 3,
    draws: 3,
    losses: 4,
    points: 12,
  },
  {
    rank: 10,
    team: 'Serbia',
    flagCode: 'rs',
    wins: 3,
    draws: 2,
    losses: 5,
    points: 11,
  },
];
export default function GroupStanding() {
  const [selectedGroup, setSelectedGroup] = useState<string>('A');

  return (
    <div className="glass-panel relative flex h-auto flex-col shadow-xl">
      <header className="flex flex-row flex-wrap items-center justify-between gap-2">
        <h1 className="text-[clamp(1rem,1.2vw,1.25rem)] font-semibold">Group Standing</h1>
        <GroupDropdown options={groups} value={selectedGroup} onChange={setSelectedGroup} />
      </header>

      {/* Point table */}
      <div className="table-scroll mt-5">
        <table className="w-full border-collapse text-left text-white">
          <thead>
            <tr className="text-xs tracking-wider text-white/60 uppercase">
              <th className="w-8 pb-3 font-medium">R</th>
              <th className="pb-3 font-medium">Team</th>
              <th className="w-10 pb-3 text-center font-medium">W</th>
              <th className="w-10 pb-3 text-center font-medium">D</th>
              <th className="w-10 pb-3 text-center font-medium">L</th>
              <th className="w-12 pb-3 text-right font-medium">Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((team) => (
              <tr key={team.rank} className="border-b border-white/10">
                <td className="relative py-3">
                  {team.rank <= 5 && (
                    <div className="to absolute top-1/2 left-0 h-6 w-9.5 -translate-y-1/2 rounded-sm bg-transparent bg-linear-to-r from-green-400/90" />
                  )}

                  <span className="pl-3">{team.rank}</span>
                </td>

                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 overflow-hidden rounded-full ring-2 ring-white/10">
                      <Image
                        src={`https://flagcdn.com/${team.flagCode}.svg`}
                        width={24}
                        height={24}
                        alt={team.team}
                        className="h-full w-full object-cover"
                        unoptimized
                      />
                    </div>

                    <span className="truncate">{team.team}</span>
                  </div>
                </td>
                <td className="py-3 text-center">{team.wins}</td>
                <td className="py-3 text-center">{team.draws}</td>
                <td className="py-3 text-center">{team.losses}</td>
                <td className="py-3 text-right font-semibold">{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
