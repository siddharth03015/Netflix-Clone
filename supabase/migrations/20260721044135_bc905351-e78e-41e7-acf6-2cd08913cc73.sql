CREATE TABLE public.my_list (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  movie_id TEXT NOT NULL,
  title TEXT NOT NULL,
  img TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, movie_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.my_list TO authenticated;
GRANT ALL ON public.my_list TO service_role;
ALTER TABLE public.my_list ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own list" ON public.my_list FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);