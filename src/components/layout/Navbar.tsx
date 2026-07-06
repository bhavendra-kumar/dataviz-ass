"use client";
import { Sun, Moon, Search, BarChart3, Bell, Settings } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";

interface NavbarProps {
  onSearch?: (value: string) => void;
  searchValue?: string;
}

export function Navbar({ onSearch, searchValue = "" }: NavbarProps) {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
        
        <div className="flex items-center gap-2 mr-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <span className="hidden font-semibold text-foreground sm:block">
            DataViz
          </span>
        </div>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search records..."
            value={searchValue}
            onChange={(e) => onSearch?.(e.target.value)}
            className="h-9 w-full rounded-lg border border-border bg-muted/40 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
            aria-label="Search records"
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
          </button>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label="Settings"
          >
            <Settings className="h-4 w-4" />
          </button>

          <button
            onClick={toggle}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <div
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-violet-600 text-sm font-semibold text-white ring-2 ring-violet-600/30 hover:ring-violet-600/60 transition-all"
            aria-label="Profile"
          >
            A
          </div>
        </div>
      </div>
    </header>
  );
}
