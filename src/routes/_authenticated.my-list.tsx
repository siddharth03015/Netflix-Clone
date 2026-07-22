import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Navbar } from "@/components/Navbar";
import { getMyList, removeFromMyList } from "@/lib/my-list.functions";
import { X } from "lucide-react";

export const Route = createFileRoute("/_authenticated/my-list")({
  head: () => ({
    meta: [
      { title: "My List — Netflix" },
      { name: "description", content: "Movies you've saved to watch later." },
    ],
  }),
  component: MyListPage,
});

function MyListPage() {
  const router = useRouter();
  const fetchList = useServerFn(getMyList);
  const removeFn = useServerFn(removeFromMyList);
  const { data, isLoading } = useQuery({
    queryKey: ["my-list"],
    queryFn: () => fetchList(),
  });
  const remove = useMutation({
    mutationFn: (movie_id: string) => removeFn({ data: { movie_id } }),
    onSuccess: () => router.invalidate(),
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-24 px-4 md:px-12 pb-20">
        <h1 className="text-2xl md:text-4xl font-bold mb-6">My List</h1>
        {isLoading ? (
          <p className="text-muted-foreground">Loading…</p>
        ) : !data || data.length === 0 ? (
          <p className="text-muted-foreground">You haven't saved any movies yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {data.map((m) => (
              <div key={m.movie_id} className="relative aspect-[2/3] rounded overflow-hidden group">
                <img src={m.img} alt={m.title} className="h-full w-full object-cover" />
                <button
                  onClick={() => remove.mutate(m.movie_id)}
                  className="absolute top-2 right-2 bg-black/70 hover:bg-black rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  aria-label={`Remove ${m.title}`}
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2">
                  <p className="text-xs md:text-sm font-semibold truncate">{m.title}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
