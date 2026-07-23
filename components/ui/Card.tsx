export default function AnimatedCard() {
  return (
    <div className="group relative mx-auto mt-4 h-[clamp(200px,55vw,300px)] w-full max-w-[min(100%,350px)] rounded-[10px] bg-[radial-gradient(circle_230px_at_0%_0%,#fff,#0c0d0d)] p-px transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_25px_60px_rgba(255,255,255,0.15)] 2xl:ml-16 2xl:mr-0">
      {/* Animated border glow */}
      <div className="absolute inset-0 rounded-[10px] bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[9px] border border-[#202222] bg-[radial-gradient(circle_280px_at_0%_0%,#444,#0c0d0d)] transition-all duration-500 group-hover:border-white/30">
        {/* Moving light sweep */}
        <div className="absolute top-0 -left-40 h-full w-24 -skew-x-12 bg-white/10 blur-2xl transition-all duration-700 group-hover:left-[130%]" />

        {/* Ray */}
        <div className="absolute top-0 left-0 h-[clamp(50px,15vw,70px)] w-[clamp(140px,55vw,220px)] origin-[30%] rotate-45 rounded-full bg-[#ffffff] opacity-20 shadow-[0_0_50px_#fff] blur-[10px]" />
        <a
          href="https://piyushpatelcodes.notion.site/274227876587806681e4de4ba96ae232?v=2742278765878060ba16000ccc52ab0e"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-block max-w-full px-4 text-center"
        >
          {/* Text */}
          <div className="bg-[linear-gradient(45deg,#000_4%,#fff,#000)] bg-clip-text text-[clamp(2.5rem,10vw,3.75rem)] font-bold text-transparent">
            Contact
          </div>

          <div className="cursor-pointer text-[clamp(0.75rem,2.5vw,0.875rem)] font-semibold tracking-wide text-gray-300 transition-colors duration-200 group-hover:text-white">
            @piyushpatelcodes
          </div>

          <div className="absolute top-full left-1/2 z-50 mt-3 w-[min(18rem,calc(100vw-2rem))] -translate-x-1/2 scale-95 rounded-2xl border border-white/20 bg-zinc-900/95 px-4 py-3 text-center text-xs font-medium text-gray-200 opacity-0 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
            Search <span className="mx-0.5 font-bold text-pink-300 italic">@piyushpatelcodes</span>{' '}
            on any platform, or <span className="font-bold text-pink-300 italic">Google it ↗</span>
            <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-t border-l border-white/20 bg-zinc-900/95" />
          </div>
        </a>
        {/* Lines */}
        <div className="absolute top-[10%] h-px w-full bg-[linear-gradient(90deg,#888888_30%,#1d1f1f_70%)]" />

        <div className="absolute bottom-[10%] h-px w-full bg-[#2c2c2c]" />

        <div className="absolute left-[10%] h-full w-px bg-[linear-gradient(180deg,#747474_30%,#222424_70%)]" />

        <div className="absolute right-[10%] h-full w-px bg-[#2c2c2c]" />
      </div>
    </div>
  );
}
