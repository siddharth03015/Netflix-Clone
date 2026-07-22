import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, Bell, ChevronDown, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-brand font-black text-2xl md:text-3xl tracking-tighter">
            NETFLIX
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-sm">
            <Link to="/" className="text-foreground hover:text-muted-foreground">Home</Link>
            <Link to="/my-list" className="text-muted-foreground hover:text-foreground">My List</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4 text-foreground">
          <Search className="h-5 w-5 cursor-pointer" />
          <Bell className="h-5 w-5 cursor-pointer" />
          {user ? (
            <button
              onClick={signOut}
              className="flex items-center gap-1 text-sm hover:text-muted-foreground"
              aria-label="Sign out"
            >
              <div className="h-8 w-8 rounded bg-brand/80 flex items-center justify-center text-xs font-bold">
                {user.email?.[0]?.toUpperCase() ?? "U"}
              </div>
              <LogOut className="h-4 w-4" />
            </button>
          ) : (
            <Link
              to="/auth"
              className="bg-brand hover:bg-brand/90 text-white text-sm font-semibold px-4 py-1.5 rounded"
            >
              Sign In
            </Link>
          )}
          <ChevronDown className="h-4 w-4 hidden md:inline" />
        </div>
      </div>
    </header>
  );
}
