"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getRoomConfig } from "@/lib/rooms";

export default function CommunicationScreen() {
  const searchParams = useSearchParams();
  const roomId = searchParams.get("room");
  const room = getRoomConfig(roomId);
  const { briefing } = room;
  const [visibleCount, setVisibleCount] = useState(0);
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    setVisibleCount(0);
    setShowCta(false);

    const timers: number[] = [];
    briefing.paragraphs.forEach((_, index) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(index + 1);
        }, 450 + index * 900),
      );
    });
    timers.push(
      window.setTimeout(() => {
        setShowCta(true);
      }, 450 + briefing.paragraphs.length * 900 + 350),
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [briefing]);

  return (
    <div className="relative flex min-h-dvh flex-col bg-black px-5 pb-8 pt-14">
      <Link
        href="/"
        className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition hover:bg-white/5 hover:text-white"
        aria-label="Back to home"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>

      <div className="mt-8 flex items-center gap-3">
        <img
          src={briefing.avatar}
          alt={briefing.name}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <p className="text-[17px] font-semibold leading-tight">{briefing.name}</p>
          <p className="text-[13px] text-muted">{briefing.role}</p>
        </div>
      </div>

      <div className="mt-8 max-w-[34rem] space-y-5">
        {briefing.paragraphs.map((text, index) =>
          index < visibleCount ? (
            <p
              key={text}
              className="reveal-line text-[22px] font-medium leading-[1.45] tracking-[-0.02em] text-white"
            >
              {text}
            </p>
          ) : null,
        )}
      </div>

      <div className="mt-auto pt-10">
        {showCta ? (
          <Link
            href={`/room?room=${roomId ?? "david"}`}
            className="reveal-cta flex w-full items-center justify-center rounded-2xl bg-white px-6 py-4 text-[16px] font-semibold text-black transition hover:bg-white/90 active:scale-[0.99]"
          >
            {room.cta}
          </Link>
        ) : (
          <div className="h-[56px]" />
        )}
      </div>
    </div>
  );
}
