"use client";

import { Clock, Compass, Heart, History, Home, ListVideo, Radio, Settings, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SUBSCRIPTIONS } from "./data";

const PRIMARY: { label: string; icon: LucideIcon }[] = [
  { label: "Home", icon: Home },
  { label: "Discover", icon: Compass },
  { label: "Shorts", icon: Sparkles },
  { label: "Following", icon: Radio },
];

const LIBRARY: { label: string; icon: LucideIcon }[] = [
  { label: "History", icon: History },
  { label: "Playlists", icon: ListVideo },
  { label: "Watch later", icon: Clock },
  { label: "Liked", icon: Heart },
];

interface SideNavProps {
  expanded: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

/**
 * Left navigation. Desktop: wide (expanded) or icon rail.
 * Mobile: off-canvas drawer with a scrim.
 */
export function SideNav({ expanded, mobileOpen, onCloseMobile }: SideNavProps) {
  return (
    <>
      {/* Desktop rail / panel */}
      <nav
        aria-label="Primary"
        className={`sticky top-16 hidden h-[calc(100dvh-4rem)] shrink-0 overflow-y-auto py-3 md:block ${expanded ? "w-60 px-3" : "w-20 px-1"}`}
      >
        {expanded ? <FullNav /> : <RailNav />}
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 md:hidden ${mobileOpen ? "" : "pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <button
          type="button"
          aria-label="Close navigation"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={onCloseMobile}
          className={`absolute inset-0 bg-black/50 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          aria-label="Primary mobile"
          className={`absolute inset-y-0 left-0 w-64 overflow-y-auto bg-lq-bg px-3 pt-20 transition-transform ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <FullNav />
        </nav>
      </div>
    </>
  );
}

function FullNav() {
  return (
    <div className="flex flex-col gap-1 text-sm">
      {PRIMARY.map((item, i) => (
        <NavRow key={item.label} {...item} active={i === 0} />
      ))}
      <hr className="my-3 border-lq-line" />
      <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-lq-muted">Library</p>
      {LIBRARY.map((item) => (
        <NavRow key={item.label} {...item} />
      ))}
      <hr className="my-3 border-lq-line" />
      <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-lq-muted">Following</p>
      {SUBSCRIPTIONS.map((sub) => (
        <a key={sub.name} href="#" className="flex h-10 items-center gap-3 rounded-xl px-3 text-lq-ink hover:bg-lq-surface">
          <span
            className="size-6 shrink-0 rounded-full"
            style={{ background: `linear-gradient(135deg, oklch(0.75 0.13 ${sub.hue}), oklch(0.5 0.12 ${sub.hue + 40}))` }}
          />
          <span className="truncate">{sub.name}</span>
        </a>
      ))}
      <hr className="my-3 border-lq-line" />
      <NavRow label="Settings" icon={Settings} />
      <p className="px-3 py-4 text-xs leading-relaxed text-lq-muted">Loqara demo. All channels and videos are fictional.</p>
    </div>
  );
}

function NavRow({ label, icon: Icon, active = false }: { label: string; icon: LucideIcon; active?: boolean }) {
  return (
    <a
      href="#"
      aria-current={active ? "page" : undefined}
      className={`flex h-10 items-center gap-4 rounded-xl px-3 ${active ? "bg-lq-surface font-medium text-lq-accent" : "text-lq-ink hover:bg-lq-surface"}`}
    >
      <Icon className="size-5" />
      {label}
    </a>
  );
}

function RailNav() {
  return (
    <div className="flex flex-col gap-1">
      {PRIMARY.map(({ label, icon: Icon }, i) => (
        <a
          key={label}
          href="#"
          aria-current={i === 0 ? "page" : undefined}
          className={`flex flex-col items-center gap-1 rounded-xl py-3 text-[11px] ${i === 0 ? "text-lq-accent" : "text-lq-ink hover:bg-lq-surface"}`}
        >
          <Icon className="size-5" />
          {label}
        </a>
      ))}
    </div>
  );
}
