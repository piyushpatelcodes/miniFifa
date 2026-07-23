'use client';

import { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

interface Props {
  onFinish: () => void;
}

export default function IntroOverlay({ onFinish }: Props) {
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const blackRef = useRef<HTMLDivElement>(null);

  const startAnimation = useCallback(() => {
    const logo = logoRef.current;
    const text = textRef.current;
    const black = blackRef.current;

    const target = document.querySelector('[data-fifa-header-logo]');

    if (!logo || !text || !black || !target) {
      onFinish();
      return;
    }

    const from = logo.getBoundingClientRect();
    const to = target.getBoundingClientRect();

    const x = to.left + to.width / 2 - (from.left + from.width / 2);
    const isMobile = window.innerWidth < 900;
    const y = isMobile
  ? to.top + to.height / 2 - (from.top + from.height / 2)
  : to.top + to.height / 2 - (from.top + from.height);

    const scale = Math.min(to.width / from.width, to.height / from.height);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: onFinish,
      });

      tl.fromTo(
      logo,
      {
        filter: "drop-shadow(0 0 0px rgba(255,255,255,0))",
      },
      {
        filter: "drop-shadow(0 0 35px rgba(255,255,255,0.8))",
        duration: 1,
        ease: "power2.out",
      }
    )
    .to(logo, {
      filter: "drop-shadow(0 0 0px rgba(255,255,255,0))",
      duration: 0.8,
      ease: "power2.in",
    }).fromTo(text, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 })
        .to(text, { opacity: 0, y: -30, delay: 0.5, duration: 0.5 })
        .to(logo, { x, y, scale, duration: 1.2, ease: 'power3.inOut' })
        .to(black, { opacity: 0, duration: 0.5 }, '-=.4');
    });

    return () => ctx.revert();
  }, [onFinish]);

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      startAnimation();
    });

    return () => cancelAnimationFrame(timer);
  }, []);

  return (
 <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
  <div ref={blackRef} className="absolute inset-0 bg-black flex-col gap-2 flex-wrap" />

  <div
    ref={logoRef}
    className="absolute top-1/2 left-1/2 aspect-[35/57] w-[clamp(70px,18vw,160px)] -translate-x-1/2 -translate-y-1/2"
  >
    <Image src="/fifa-logo.png" alt="FIFA" fill priority className="object-contain" />
  </div>

  <div
    ref={textRef}
    className="mix-blend-difference absolute top-[calc(40%+clamp(220px,20vw,300px))] left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center tracking-tighter uppercase opacity-0"
  >
    <h1 className="text-[clamp(2rem,7vw,3.5rem)] leading-none font-extrabold text-white">
      World Cup
    </h1>
    <h1 className="text-[clamp(2rem,7vw,3.5rem)] leading-none font-extrabold">
      2026
    </h1>
  </div>
</div>

  );
}
