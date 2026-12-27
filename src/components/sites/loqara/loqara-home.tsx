"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, VIDEOS, type Category } from "./data";
import { SideNav } from "./side-nav";
import { TopBar } from "./top-bar";
import { VideoCard } from "./video-card";

/** Loqara homepage shell: owns nav, category and search state. */
export function LoqaraHome() {
  const [navExpanded, setNavExpanded] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");

  const videos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIDEOS.filter(
      (v) =>
        (category === "All" || v.category === category) &&
        (!q || v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const toggleNav = () => {
    if (window.matchMedia("(min-width: 768px)").matches) setNavExpanded((v) => !v);
    else setMobileNavOpen((v) => !v);
  };

  return (
    <div className="min-h-dvh bg-lq-bg text-lq-ink">
      <TopBar query={query} onQueryChange={setQuery} onToggleNav={toggleNav} />
      <div className="flex">
        <SideNav expanded={navExpanded} mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />
        <main className="min-w-0 flex-1 px-4 pb-12 sm:px-6">
          <div className="sticky top-16 z-20 -mx-4 flex gap-2 overflow-x-auto bg-lq-bg/85 px-4 py-3 backdrop-blur-md [scrollbar-width:none] sm:-mx-6 sm:px-6">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => setCategory(c)}
                className={`h-8 shrink-0 rounded-full px-4 text-sm font-medium transition-colors ${
                  c === category ? "bg-lq-accent text-lq-bg" : "bg-lq-surface text-lq-ink hover:bg-lq-raised"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {videos.length > 0 ? (
            <div className="mt-3 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 min-[2200px]:grid-cols-5">
              {videos.map((v) => (
                <VideoCard key={v.id} video={v} />
              ))}
            </div>
          ) : (
            <div className="mt-24 text-center text-lq-muted">
              <p className="text-lg font-medium text-lq-ink">Nothing turned up</p>
              <p className="mt-1 text-sm">Try another search or category.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
