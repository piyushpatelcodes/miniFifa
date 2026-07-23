'use client';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';
import Hero from '../components/Hero';
import GroupStanding from '../components/GroupStanding';
import Leftsidebar from '../components/Leftsidebar';
import LiveMatchStats from '../components/LiveMatchStats';
import AnimationCard from '../components/ui/Card';
import IntroOverlay from '../components/IntroOverlay';

const images = ['/image.png', '/bus.jpg', '/grp.jpeg'];

export default function Home() {
  const listInnerRef = useRef<HTMLDivElement | null>(null);
  const [showFade, setShowFade] = useState(true);
  const [introFinished, setIntroFinished] = useState(false);
  const [current, setCurrent] = useState(0);

  const onScroll = () => {
    if (!listInnerRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = listInnerRef.current;
    const isAtBottom = Math.abs(scrollTop + clientHeight - scrollHeight) < 2;
    setShowFade(!isAtBottom);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!introFinished) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [introFinished]);

  return (
    <>
      {!introFinished && <IntroOverlay onFinish={() => setIntroFinished(true)} />}

      <section
        id="hero"
        className={`min-h-screen bg-black ${
          !introFinished ? 'pointer-events-none -z-10 h-screen overflow-hidden' : ''
        }`}
      >
        <div
          ref={listInnerRef}
          onScroll={onScroll}
          className="hide-scrollbar min-h-screen overflow-x-hidden overflow-y-auto bg-black 2xl:min-h-[clamp(900px,100vh,1200px)]"
        >
          {/* Hero Image */}
          <div className="relative mx-auto h-[clamp(180px,55vh,65vh)] w-[90%] overflow-hidden sm:w-full sm:max-w-[min(90vw,1400px)] 2xl:w-[47%]">
            <div
              className="flex h-full transition-transform duration-700 ease-in-out will-change-transform"
              style={{
                transform: `translate3d(-${current * 100}%, 0, 0)`,
              }}
            >
              {images.map((src, index) => (
                <div key={index} className="relative h-full w-full flex-none">
                  <Image
                    src={src}
                    fill
                    alt={`Slide ${index + 1}`}
                    priority={index === 0}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, (max-width: 1280px) 80vw, 70vw"
                    className="rounded-b-[clamp(16px,2.5vw,40px)] object-cover"
                  />
                  <div className="pointer-events-none absolute top-0 right-0 left-0 h-24 bg-linear-to-b from-black/80 to-transparent" />
                </div>
              ))}
            </div>
            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 sm:flex">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className="relative h-2 w-2 rounded-full bg-white/40 transition-all duration-300"
                >
                  <span
                    className={`absolute inset-0 rounded-full bg-white transition-transform duration-300 ${
                      current === index ? 'scale-125 opacity-100' : 'scale-75 opacity-40'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          {/*
            < lg: single column stack
            lg–xl: two-column grid
            2xl+: absolute overlay (original desktop dashboard)
          */}
          <div className="grid grid-cols-1 gap-[clamp(12px,2vw,24px)] p-[clamp(12px,2vw,24px)] md:grid-cols-2 lg:grid-cols-2 lg:items-start 2xl:pointer-events-none 2xl:absolute 2xl:inset-0 2xl:block 2xl:gap-0 2xl:p-0">
            {/* Left Sidebar */}
            <div className="min-w-0 justify-center justify-items-center lg:col-start-1 lg:row-start-1 2xl:pointer-events-auto 2xl:absolute 2xl:top-[clamp(16px,2vw,32px)] 2xl:left-[clamp(8px,2vw,32px)] 2xl:z-10">
              <Leftsidebar />
            </div>

            {/* Right column: Live Match + Group Standing + Contact */}
            <div
              style={{ justifyContent: 'center', alignItems: 'center' }}
              className="flex min-w-0 flex-col gap-[clamp(12px,2vw,24px)] lg:col-start-2 lg:row-start-1 2xl:pointer-events-auto 2xl:absolute 2xl:top-[clamp(16px,2vw,32px)] 2xl:right-[clamp(8px,2vw,32px)] 2xl:z-10"
            >
              <LiveMatchStats />
              <GroupStanding />
              <AnimationCard />
            </div>

            {/* AI Simulator — full width below grid on lg–xl, overlay on 2xl+ */}
            <div className="min-w-0 lg:col-span-2 lg:col-start-1 lg:row-start-2 2xl:pointer-events-auto 2xl:absolute 2xl:top-[clamp(600px,85vh,1050px)] 2xl:left-1/2 2xl:z-10 2xl:w-[clamp(400px,47vw,1400px)] 2xl:-translate-x-1/2 2xl:-translate-y-1/2">
              <Hero />
            </div>
          </div>

          {showFade && (
            <div className="pointer-events-none fixed bottom-0 left-0 z-20 h-[clamp(48px,6vh,96px)] w-full bg-linear-to-t from-black/80 to-transparent" />
          )}
        </div>
      </section>
    </>
  );
}
