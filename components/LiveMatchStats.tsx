import { ChevronsLeftRight, Volleyball } from 'lucide-react';
import Image from 'next/image';

const match = {
  homeTeam: {
    name: 'Spain',
    flag: 'https://flagcdn.com/es.svg',
  },
  awayTeam: {
    name: 'Germany',
    flag: 'https://flagcdn.com/de.svg',
  },

  homeScore: 2,
  awayScore: 1,

  status: 'Full Time',

  homeScorers: ["Erling Haaland 23'", "Phil Foden 74'"],

  awayScorers: ["Mohamed Salah 45'"],
};

export default function LiveMatchStats() {
  const homeWon = match.homeScore > match.awayScore;
  const awayWon = match.awayScore > match.homeScore;
  const draw = match.homeScore === match.awayScore;

  return (
    <div className="glass-panel relative flex h-auto flex-col shadow-xl mt-[5%] md:mt-0">
       <header className="flex flex-row flex-wrap items-center justify-between gap-2">
        <h1 className="text-[clamp(1rem,1.2vw,1.25rem)] font-semibold">Live Matches</h1>
        <ChevronsLeftRight
          size={30}
          className="-rotate-45 cursor-pointer rounded-full bg-gray-200/20 p-1 font-thin text-white/50 transition-all duration-300 ease-in-out hover:text-white"
        />
      </header>

      <main className="mt-4">
        <div className="flex flex-row items-center justify-center gap-3 text-sm font-semibold">
          <h1>First Stage</h1>
          <Volleyball size={15} className="text-white/60" />
          <h1>Group K</h1>
        </div>
        <p className="mt-2 text-center text-xs font-light tracking-wide">England Stadium</p>

        {/* Match Details */}
        <div className="mt-6">
          <div className="flex items-start justify-between gap-4">
            {/* Home */}
            <div className="flex min-w-0 flex-1 flex-col items-center">
              <div className="relative h-10 w-10  sm:h-18 sm:w-18">
                <Image
                  src={match.homeTeam.flag}
                  alt={match.homeTeam.name}
                  fill
                  className="rounded-full border-2 border-white/20 object-cover"
                />
              </div>

              <h2 className="text-md mt-3 truncate text-center font-semibold">
                {match.homeTeam.name}
              </h2>

              <div className="mt-2 space-y-1 text-center text-[11px] text-white/70 sm:text-xs">
                {match.homeScorers.map((player, i) => (
                  <p key={i}>{player}</p>
                ))}
              </div>
            </div>

            {/* Score */}
            <div className="flex shrink-0 flex-col items-center px-2 sm:px-4">
              <div className="flex items-center leading-none">
                <span
                  className={`text-3xl sm:text-5xl md:text-6xl ${
                    draw ? 'font-bold' : homeWon ? 'font-bold' : 'font-medium text-white/70'
                  }`}
                >
                  {match.homeScore}
                </span>

                <span className="mx-2 text-2xl font-medium text-white/40 sm:mx-3 sm:text-4xl">
                  -
                </span>

                <span
                  className={`text-3xl sm:text-5xl md:text-6xl ${
                    draw ? 'font-bold' : awayWon ? 'font-bold' : 'font-medium text-white/70'
                  }`}
                >
                  {match.awayScore}
                </span>
              </div>

              <span className="mt-6 rounded-full bg-white/10 px-3 py-1 text-[10px] tracking-wider text-white/70 uppercase sm:text-xs">
                {match.status}
              </span>
            </div>

            {/* Away */}
            <div className="flex min-w-0 flex-1 flex-col items-center">
              <div className="relative h-10 w-10  sm:h-18 sm:w-18">
                <Image
                  src={match.awayTeam.flag}
                  alt={match.awayTeam.name}
                  fill
                  className="rounded-full border-2 border-white/20 object-cover"
                />
              </div>

              <h2 className="text-md mt-3 truncate text-center font-semibold">
                {match.awayTeam.name}
              </h2>

              <div className="mt-2 space-y-1 text-center text-[11px] text-white/70 sm:text-xs">
                {match.awayScorers.map((player, i) => (
                  <p key={i}>{player}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
