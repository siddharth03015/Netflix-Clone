import { Play, Info } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section className="relative h-[85vh] w-full">
      <img
        src={hero}
        alt="Featured"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-end md:justify-center px-4 md:px-12 pb-24 md:pb-0 max-w-2xl">
        <p className="text-brand font-semibold text-sm md:text-base uppercase tracking-wider mb-2">
          N Series
        </p>
        <h1 className="text-4xl md:text-7xl font-black leading-tight mb-4">
          Midnight in Neo Tokyo
        </h1>
        <p className="text-sm md:text-lg text-foreground/90 mb-6 max-w-lg">
          A jaded ex-detective navigates the rain-soaked streets of a neon metropolis
          in search of a ghost from his past. Nothing is what it seems.
        </p>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 md:px-8 md:py-3 rounded font-semibold hover:bg-primary/80 transition">
            <Play className="h-5 w-5 fill-current" /> Play
          </button>
          <button className="flex items-center gap-2 bg-secondary/70 text-secondary-foreground px-6 py-2 md:px-8 md:py-3 rounded font-semibold hover:bg-secondary transition">
            <Info className="h-5 w-5" /> More Info
          </button>
        </div>
      </div>
    </section>
  );
}
