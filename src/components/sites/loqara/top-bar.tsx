"use client";

import { Bell, Menu, Mic, Plus, Search, X } from "lucide-react";
import { useState } from "react";
import { LoqaraLogo } from "./logo";

interface TopBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onToggleNav: () => void;
}

/** Sticky header: nav toggle, logo, search (collapses to an icon on small screens) and account actions. */
export function TopBar({ query, onQueryChange, onToggleNav }: TopBarProps) {
  const [mobileSearch, setMobileSearch] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-lq-line bg-lq-bg/85 px-3 backdrop-blur-md sm:px-5">
      {mobileSearch ? (
        <button type="button" aria-label="Close search" onClick={() => setMobileSearch(false)} className="lq-icon-btn sm:hidden">
          <X className="size-5" />
        </button>
      ) : (
        <>
          <button type="button" aria-label="Toggle navigation" onClick={onToggleNav} className="lq-icon-btn">
            <Menu className="size-5" />
          </button>
          <a href="#" aria-label="Loqara home" className="shrink-0">
            <LoqaraLogo />
          </a>
        </>
      )}

      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className={`${mobileSearch ? "flex" : "hidden"} mx-auto w-full max-w-xl flex-1 items-center gap-2 sm:flex`}
      >
        <label className="flex h-10 flex-1 items-center gap-2 rounded-2xl border border-lq-line bg-lq-surface px-4 focus-within:border-lq-accent">
          <Search className="size-4 text-lq-muted" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search videos and channels"
            className="w-full bg-transparent text-sm text-lq-ink outline-none placeholder:text-lq-muted"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => onQueryChange("")} className="text-lq-muted hover:text-lq-ink">
              <X className="size-4" />
            </button>
          )}
        </label>
        <button type="button" aria-label="Voice search" className="lq-icon-btn hidden bg-lq-surface md:inline-flex">
          <Mic className="size-4" />
        </button>
      </form>

      {!mobileSearch && (
        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <button type="button" aria-label="Search" onClick={() => setMobileSearch(true)} className="lq-icon-btn sm:hidden">
            <Search className="size-5" />
          </button>
          <button type="button" className="hidden h-9 items-center gap-1.5 rounded-xl bg-lq-surface px-3 text-sm font-medium text-lq-ink hover:bg-lq-raised md:inline-flex">
            <Plus className="size-4" /> Upload
          </button>
          <button type="button" aria-label="Notifications" className="lq-icon-btn relative">
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-lq-warm" />
          </button>
          <span className="ml-1 grid size-8 place-items-center rounded-full bg-gradient-to-br from-lq-accent to-lq-warm text-xs font-bold text-lq-bg">
            LQ
          </span>
        </div>
      )}
    </header>
  );
}
