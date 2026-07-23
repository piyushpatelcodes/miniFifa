import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black text-white">
      <div className="relative flex items-center justify-center">
        <div className="pointer-events-none relative h-[clamp(240px,34vw,520px)] w-[clamp(150px,18vw,300px)]">
          <Image
            src="/fifa-logo.png"
            alt=""
            fill
            priority
            className="object-contain"
          />
        </div>

        <h1 className="absolute z-10 text-[clamp(4rem,8vw,7rem)] leading-none font-black tracking-tight mix-blend-difference">
          404
        </h1>
      </div>

      <div className="mt-10 flex flex-col items-center text-center">
        <p className="text-sm uppercase tracking-[0.35em]">
          Page not found
        </p>

        <Link
          href="/"
          className="mt-8 rounded-full border border-white/20 bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wider text-black transition hover:bg-white/90"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
