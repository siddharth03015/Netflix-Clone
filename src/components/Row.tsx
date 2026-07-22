import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Check } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type { Movie } from "@/lib/movies";
import { useAuth } from "@/hooks/use-auth";
import { getMyList, addToMyList, removeFromMyList } from "@/lib/my-list.functions";
import { MovieModal } from "@/components/MovieModal";

export function Row({ title, items }: { title: string; items: Movie[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Movie | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const fetchList = useServerFn(getMyList);
  const addFn = useServerFn(addToMyList);
  const removeFn = useServerFn(removeFromMyList);

  const { data: myList } = useQuery({
    queryKey: ["my-list"],
    queryFn: () => fetchList(),
    enabled: !!user,
  });
  const savedIds = new Set((myList ?? []).map((m) => m.movie_id));

  const add = useMutation({
    mutationFn: (m: Movie) => addFn({ data: { movie_id: m.id, title: m.title, img: m.img } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["my-list"] }),
  });
  const remove = useMutation({
    mutationFn: (id: string) => removeFn({ data: { movie_id: id } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["my-list"] }),
  });

  const toggle = (m: Movie) => {
    if (!user) return navigate({ to: "/auth" });
    savedIds.has(m.id) ? remove.mutate(m.id) : add.mutate(m);
  };

  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.9, behavior: "smooth" });
  };

  return (
    <div className="group/row py-4 md:py-6">
      <h2 className="text-lg md:text-2xl font-bold px-4 md:px-12 mb-3">{title}</h2>
      <div className="relative">
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-0 bottom-0 z-20 w-12 bg-black/50 opacity-0 group-hover/row:opacity-100 transition flex items-center justify-center"
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        <div
          ref={ref}
          className="no-scrollbar flex gap-2 overflow-x-auto scroll-smooth px-4 md:px-12"
        >
          {items.map((m, i) => {
            const saved = savedIds.has(m.id);
            return (
              <button
                type="button"
                key={`${m.id}-${i}`}
                onClick={() => setActive(m)}
                className="group/card relative flex-none w-[160px] md:w-[240px] aspect-[2/3] rounded overflow-hidden transition-transform duration-300 hover:scale-105 hover:z-10 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
              >
                <img
                  src={m.img}
                  alt={m.title}
                  loading="lazy"
                  className="h-full w-full object-cover pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition flex flex-col justify-between p-3">
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(m);
                    }}
                    className="self-end bg-black/70 hover:bg-black rounded-full p-1.5 border border-white/40"
                    aria-label={saved ? `Remove ${m.title}` : `Add ${m.title} to list`}
                  >
                    {saved ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                  <span className="text-sm font-semibold">{m.title}</span>
                </div>
              </button>
            );
          })}
        </div>
        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-0 bottom-0 z-20 w-12 bg-black/50 opacity-0 group-hover/row:opacity-100 transition flex items-center justify-center"
          aria-label="Scroll right"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>
      <MovieModal
        movie={active}
        onClose={() => setActive(null)}
        saved={active ? savedIds.has(active.id) : false}
        onToggleSave={toggle}
      />
    </div>
  );
}
