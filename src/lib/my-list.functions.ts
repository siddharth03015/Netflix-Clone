import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getMyList = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("my_list")
      .select("movie_id, title, img, created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

const movieSchema = z.object({
  movie_id: z.string().min(1),
  title: z.string().min(1),
  img: z.string().min(1),
});

export const addToMyList = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => movieSchema.parse(d))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("my_list")
      .upsert({ ...data, user_id: context.userId });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const removeFromMyList = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ movie_id: z.string() }).parse(d))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("my_list")
      .delete()
      .eq("movie_id", data.movie_id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
