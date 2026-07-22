import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In — Netflix" },
      { name: "description", content: "Sign in to your Netflix account to save movies to your list." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const fn = mode === "signin" ? supabase.auth.signInWithPassword : supabase.auth.signUp;
    const { error } = await fn.call(supabase.auth, {
      email,
      password,
      options: { emailRedirectTo: window.location.origin },
    } as never);
    setBusy(false);
    if (error) return setError(error.message);
    navigate({ to: "/" });
  };

  const google = async () => {
    setError(null);
    const res = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (res.error) setError(res.error.message ?? "Google sign-in failed");
    else if (!res.redirected) navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <div className="px-4 md:px-12 py-6">
        <Link to="/" className="text-brand font-black text-3xl tracking-tighter">NETFLIX</Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-black/75 p-8 md:p-12 rounded">
          <h1 className="text-3xl font-bold mb-6">
            {mode === "signin" ? "Sign In" : "Sign Up"}
          </h1>
          <form onSubmit={submit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-800 rounded px-4 py-3 outline-none focus:bg-neutral-700"
            />
            <input
              type="password"
              placeholder="Password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-neutral-800 rounded px-4 py-3 outline-none focus:bg-neutral-700"
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full bg-brand hover:bg-brand/90 text-white font-semibold py-3 rounded transition disabled:opacity-60"
            >
              {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Sign Up"}
            </button>
          </form>
          <div className="my-4 text-center text-sm text-neutral-400">OR</div>
          <button
            onClick={google}
            className="w-full bg-neutral-700 hover:bg-neutral-600 text-white font-semibold py-3 rounded transition"
          >
            Continue with Google
          </button>
          <p className="mt-8 text-neutral-400 text-sm">
            {mode === "signin" ? "New to Netflix?" : "Already have an account?"}{" "}
            <button
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="text-white hover:underline"
            >
              {mode === "signin" ? "Sign up now" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
