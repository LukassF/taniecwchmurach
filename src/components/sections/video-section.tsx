import { useRef, useState } from "react";

import { Cloud, Play } from "lucide-react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

import { SectionHeader } from "./section-header";

export function VideoSection() {
  const revealRef = useScrollReveal<HTMLDivElement>({ y: 60, duration: 1 });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
    setIsPlaying(true);
  };

  return (
    <section id="wideo" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="Zobacz na żywo"
          title={
            <>
              Zobacz <span className="font-serif italic text-primary">Efekt na Żywo</span>
            </>
          }
          subtitle="Krótki film pokazujący efekt tańca w Obłokach Pachnącej Mgły."
        />

        <div
          ref={revealRef}
          className="relative mx-auto mt-14 aspect-video max-w-4xl overflow-hidden rounded-3xl border-2 border-primary/50 shadow-[0_40px_100px_-30px_rgba(197,160,89,0.5)]"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            controls={isPlaying}
            playsInline
            preload="metadata"
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            aria-label="Pokaz efektu suchego lodu na weselu"
          >
            <source src="/wedding.mp4" type="video/mp4" />
          </video>

          {!isPlaying && (
            <>
              <div
                className="absolute inset-0 bg-gradient-to-br from-charcoal/60 via-taupe/40 to-charcoal/70"
                style={{
                  backgroundImage: "linear-gradient(135deg, #2C2623 0%, #8C7A6B 50%, #2C2623 100%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={handlePlay}
                  className="group flex h-24 w-24 items-center justify-center rounded-full bg-white/95 shadow-2xl backdrop-blur transition-transform hover:scale-105"
                  aria-label="Odtwórz wideo"
                >
                  <Play className="ml-1 h-9 w-9 fill-primary text-primary" strokeWidth={1.2} />
                  <span className="absolute inset-0 rounded-full border border-white/70 animate-ping" />
                </button>
              </div>
              <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-xs font-medium text-white backdrop-blur">
                <Cloud className="h-4 w-4" strokeWidth={1.8} /> Pierwszy taniec · 0:11
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
