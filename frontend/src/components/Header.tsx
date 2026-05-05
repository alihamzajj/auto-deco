import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, Heart, Bell, User, LogOut, LayoutGrid, PlusSquare, ListChecks, Settings, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useFavorites } from "@/hooks/useFavorites";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Buy", icon: LayoutGrid },
  { to: "/sell", label: "Sell", icon: PlusSquare },
  { to: "/listings", label: "My Listings", icon: ListChecks },
  { to: "/favorites", label: "Favorites", icon: Heart },
];

export function Header() {
  const navigate = useNavigate();
  const { ids } = useFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/?q=${encodeURIComponent(query.trim())}`);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-primary/30">
      {/* Top hairline accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container flex h-20 items-center gap-6">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-6">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative px-4 py-2 font-display text-xs uppercase tracking-deco transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-px w-8 bg-primary" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Search */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md ml-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the collection…"
            aria-label="Search cars"
            className="w-full h-11 pl-10 pr-4 bg-transparent border-b-2 border-primary/40 font-sans text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:shadow-[0_4px_10px_rgba(212,175,55,0.2)] transition-all"
          />
        </form>

        {/* Right side */}
        <div className="flex items-center gap-2 ml-auto md:ml-0">
          <Link
            to="/favorites"
            aria-label={`Favorites (${ids.length})`}
            className="hidden sm:flex relative h-11 w-11 items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          >
            <Heart className="h-5 w-5" />
            {ids.length > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-primary text-primary-foreground font-display text-[10px] px-1">
                {ids.length}
              </span>
            )}
          </Link>

          <button
            aria-label="Notifications"
            className="hidden sm:flex relative h-11 w-11 items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full" />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label="Account menu"
                className="relative h-11 w-11 border-2 border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                style={{ transform: "rotate(45deg)" }}
              >
                <User className="h-4 w-4" style={{ transform: "rotate(-45deg)" }} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 mt-3 bg-card border-primary/40 rounded-none"
            >
              <DropdownMenuLabel className="font-display uppercase tracking-deco text-xs text-primary">
                Eleanor Vance
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-primary/20" />
              <DropdownMenuItem asChild className="font-sans uppercase tracking-deco text-xs cursor-pointer focus:bg-primary/10 focus:text-primary">
                <Link to="/profile"><Settings className="mr-2 h-4 w-4" />Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="font-sans uppercase tracking-deco text-xs cursor-pointer focus:bg-primary/10 focus:text-primary">
                <Link to="/listings"><ListChecks className="mr-2 h-4 w-4" />My Listings</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="font-sans uppercase tracking-deco text-xs cursor-pointer focus:bg-primary/10 focus:text-primary">
                <Link to="/purchases"><LayoutGrid className="mr-2 h-4 w-4" />My Purchases</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="font-sans uppercase tracking-deco text-xs cursor-pointer focus:bg-primary/10 focus:text-primary">
                <Link to="/favorites"><Heart className="mr-2 h-4 w-4" />Favorites</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-primary/20" />
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button className="w-full text-left flex items-center px-2 py-1.5 font-sans uppercase tracking-deco text-xs hover:bg-primary/10 hover:text-primary transition-colors">
                    <LogOut className="mr-2 h-4 w-4" />Logout
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-card border-2 border-primary/50 rounded-none">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="font-display uppercase tracking-deco text-primary">
                      Take your leave?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-muted-foreground">
                      You'll need to sign in again to access your account.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="rounded-none border-primary/50 text-foreground hover:bg-primary/10 hover:text-primary uppercase tracking-deco text-xs">
                      Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => navigate("/login")}
                      className="rounded-none bg-primary text-primary-foreground hover:bg-primary-light uppercase tracking-deco text-xs"
                    >
                      Confirm
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden h-11 w-11 flex items-center justify-center text-primary"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-primary/30 bg-card">
          <form onSubmit={handleSearch} className="px-6 py-4 md:hidden relative">
            <Search className="absolute left-9 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the collection…"
              className="w-full h-11 pl-10 pr-4 bg-transparent border-b-2 border-primary/40 text-sm focus:outline-none focus:border-primary"
            />
          </form>
          <nav className="px-6 pb-6 flex flex-col gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 py-3 px-2 font-display text-xs uppercase tracking-deco border-l-2",
                    isActive ? "border-primary text-primary" : "border-transparent text-muted-foreground",
                  )
                }
              >
                <Icon className="h-4 w-4" /> {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
