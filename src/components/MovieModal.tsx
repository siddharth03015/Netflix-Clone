import { useEffect, useRef, useState } from "react";
import { X, Play, Plus, Check, Volume2, VolumeX } from "lucide-react";
import type { Movie } from "@/lib/movies";

const SAMPLE_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

const GENRES = ["Drama", "Thriller", "Action", "Sci-Fi", "Mystery", "Adventure"];
const YEARS = [2021, 2022, 2023, 2024, 2025];

function detailsFor(m: Movie) {
  const seed = m.id.charCodeAt(0) || 1;
  return {
    year: YEARS[seed % YEARS.length],
    match: 85 + (seed % 15),
    rating: ["TV-14", "TV-MA", "PG-13", "R"][seed % 4],
    seasons: 1 + (seed % 5),
    genres: [GENRES[seed % GENRES.length], GENRES[(seed + 2) % GENRES.length]],
    description:
      `${m.title} follows an unforgettable journey through moments of triumph and heartbreak. ` +
      `A gripping story of ambition, loyalty, and the choices that define us.`,
    cast: ["Ava Reyes", "Marcus Kim", "Isla Novak", "Diego Ruiz"],
  };
}

export function MovieModal({
  movie,
  onClose,
  saved,
  onToggleSave,
}: {
  movie: Movie | null;
  onClose: () => void;
  saved: boolean;
  onToggleSave: (m: Movie) => void;
}) {
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!movie) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener("keydown", onKey);
    };
  }, [movie, onClose]);

  if (!movie) return null;
  const d = detailsFor(movie);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/80 backdrop-blur-sm p-0 md:p-8 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full md:max-w-3xl md:rounded-lg overflow-hidden bg-neutral-950 shadow-2xl my-0 md:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 rounded-full bg-black/80 hover:bg-black p-2"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            src={SAMPLE_VIDEO}
            poster={movie.img}
            autoPlay
            muted={muted}
            loop
            playsInline
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent pointer-events-none" />

          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 flex flex-col gap-4">
            <h2 className="text-2xl md:text-4xl font-extrabold drop-shadow-lg">
              {movie.title}
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="flex items-center gap-2 bg-white text-black font-semibold px-5 py-2 rounded hover:bg-white/90"
              >
                <Play className="h-5 w-5 fill-black" />
                {playing ? "Pause" : "Play"}
              </button>
              <button
                onClick={() => onToggleSave(movie)}
                className="rounded-full border-2 border-white/60 bg-black/50 hover:border-white p-2"
                aria-label={saved ? "Remove from My List" : "Add to My List"}
              >
                {saved ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              </button>
              <button
                onClick={() => setMuted((m) => !m)}
                className="ml-auto rounded-full border-2 border-white/60 bg-black/50 hover:border-white p-2"
                aria-label={muted ? "Unmute" : "Mute"}
              >
                {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 p-4 md:p-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-green-500 font-semibold">{d.match}% Match</span>
              <span className="text-neutral-400">{d.year}</span>
              <span className="border border-neutral-500 px-1.5 text-xs text-neutral-300">
                {d.rating}
              </span>
              <span className="text-neutral-400">{d.seasons} Seasons</span>
              <span className="border border-neutral-600 px-1.5 text-xs text-neutral-400 rounded-sm">
                HD
              </span>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-neutral-200">
              {d.description}
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-neutral-500">Cast: </span>
              <span className="text-neutral-200">{d.cast.join(", ")}</span>
            </div>
            <div>
              <span className="text-neutral-500">Genres: </span>
              <span className="text-neutral-200">{d.genres.join(", ")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
