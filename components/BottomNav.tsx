"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();
  const homeActive = pathname === "/";

  return (
    <nav className="sticky bottom-0 z-20 border-t border-white/5 bg-black/95 px-10 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          aria-label="Home"
          className={`flex h-11 w-11 items-center justify-center rounded-full transition ${
            homeActive ? "text-white" : "text-white/45"
          }`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3.2 3.5 10.4V21h5.8v-5.4h5.4V21h5.8V10.4L12 3.2Z" />
          </svg>
        </Link>

        <button
          type="button"
          aria-label="Search"
          className="flex h-11 w-11 items-center justify-center rounded-full text-white/45"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>

        <button
          type="button"
          aria-label="Status"
          className="relative flex h-11 w-11 items-center justify-center"
        >
          <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-danger ring-2 ring-black" />
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-status-green">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2a5 5 0 0 1 5 5v1.2a4.8 4.8 0 0 1-9.6 0V7a5 5 0 0 1 5-5Zm-7.5 16.2C6.1 15.4 8.7 14 12 14s5.9 1.4 7.5 4.2c.3.5-.1 1.1-.7 1.1H5.2c-.6 0-1-.6-.7-1.1Z" />
            </svg>
          </span>
        </button>
      </div>
    </nav>
  );
}
