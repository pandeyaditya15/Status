"use client";

import Link from "next/link";
import BottomNav from "./BottomNav";

const chips = [
  { label: "For you", active: true },
  { label: "Premier League", icon: "ball" },
  { label: "Champions League", icon: "trophy" },
];

type HomeCard = {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  avatar: string;
  verified?: boolean;
};

const sections: { title: string; action: string; cards: HomeCard[] }[] = [
  {
    title: "Press & Media",
    action: "View all",
    cards: [
      {
        id: "david",
        name: "David Mercer",
        subtitle: "Sky Sports FC",
        image: "/avatars/bg-press.jpg",
        avatar: "/avatars/david.jpg",
        verified: true,
      },
      {
        id: "press-2",
        name: "Claire Owens",
        subtitle: "BBC Sport",
        image: "/avatars/bg-press-2.jpg",
        avatar: "/avatars/elena.jpg",
        verified: true,
      },
    ],
  },
  {
    title: "Fan Campaign",
    action: "Explore more",
    cards: [
      {
        id: "james",
        name: "James Reid",
        subtitle: "Fan Campaign",
        image: "/avatars/bg-fan.jpg",
        avatar: "/avatars/james.jpg",
      },
      {
        id: "fan-2",
        name: "Priya Thakur",
        subtitle: "Supporters Trust",
        image: "/avatars/bg-fan-2.jpg",
        avatar: "/avatars/aisha.jpg",
      },
    ],
  },
  {
    title: "Internal Staff",
    action: "Explore more",
    cards: [
      {
        id: "staff",
        name: "Mark Ellis",
        subtitle: "Club Secretary",
        image: "/avatars/bg-staff.jpg",
        avatar: "/avatars/staff.jpg",
      },
      {
        id: "staff-2",
        name: "Helen Brooks",
        subtitle: "Media Officer",
        image: "/avatars/bg-press.jpg",
        avatar: "/avatars/sarah.jpg",
      },
    ],
  },
];

function ChipIcon({ type }: { type?: string }) {
  if (type === "ball") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-90">
        <path d="M12 2a10 10 0 1 0 .01 20.01A10 10 0 0 0 12 2Zm3.6 3.2 1.7 1.7-2.3 1.1-1.5-2.3 2.1-.5ZM8.4 5.2l2.1.5-1.5 2.3-2.3-1.1 1.7-1.7ZM5.1 10.3l1.2-2.3 2.4.9-.1 2.6-2.6.4-.9-1.6Zm.9 5.1 1.7 1.7-2.1.5-1.5-2.3 1.9.1Zm4.2 2.8-1.1-2.4 2-.9 2 .9-1.1 2.4H10.2Zm7.8-2.8.1-1.9 1.9-.1.9 1.6-2.6-.4-.3.8Zm1-4.8-2.6-.4-.1-2.6 2.4-.9 1.2 2.3-.9 1.6Z" />
      </svg>
    );
  }
  if (type === "trophy") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-90">
        <path d="M7 3h10v2h3v3a5 5 0 0 1-5 5h-1.1A4.99 4.99 0 0 1 17 17v1h-3v2h5v2H5v-2h5v-2H7v-1a5 5 0 0 1 3.1-4H9a5 5 0 0 1-5-5V5h3V3Zm12 2h-1v3.2A3 3 0 0 0 19 5ZM6 5H5a3 3 0 0 0 1 3.2V5Z" />
      </svg>
    );
  }
  return null;
}

export default function HomeScreen() {
  return (
    <div className="flex min-h-dvh flex-col bg-black">
      <header className="sticky top-0 z-20 bg-black/90 px-4 pb-2 pt-4 backdrop-blur">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <h1 className="text-[28px] font-bold leading-none tracking-tight">status</h1>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="mt-1 text-white/80">
              <path d="M7 10.5 12 15l5-4.5H7Z" />
            </svg>
          </div>
          <div className="flex items-center gap-4 text-white/90">
            <button type="button" aria-label="Notifications">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22a2.4 2.4 0 0 0 2.4-2.4h-4.8A2.4 2.4 0 0 0 12 22Zm7.2-6V11a7.2 7.2 0 1 0-14.4 0v5L3 17.8V19h18v-1.2l-1.8-1.8Z" />
              </svg>
            </button>
            <button type="button" aria-label="Settings">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.4 13a7.7 7.7 0 0 0 0-2l2-1.6-2-3.4-2.5 1a7.6 7.6 0 0 0-1.7-1L14.8 3h-5.6L8.8 5.9a7.6 7.6 0 0 0-1.7 1l-2.5-1-2 3.4 2 1.6a7.7 7.7 0 0 0 0 2l-2 1.6 2 3.4 2.5-1a7.6 7.6 0 0 0 1.7 1L9.2 21h5.6l.4-2.9a7.6 7.6 0 0 0 1.7-1l2.5 1 2-3.4-2-1.6ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mb-3 flex items-center gap-2 text-[13px]">
          <span className="text-white/70">Club rating</span>
          <span className="font-semibold text-white">78</span>
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-white/40 text-[10px] text-white/60">
            i
          </span>
          <div className="ml-auto flex items-center gap-2">
            <span className="flex items-center gap-1 font-semibold text-gold">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2 4 14h7l-1 8 10-14h-7l0-6Z" />
              </svg>
              1,240
            </span>
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2">
          <div className="relative h-8 flex-1 overflow-hidden rounded-full bg-[#3a2f12]">
            <div className="absolute inset-y-0 left-0 w-[78%] rounded-full bg-gradient-to-r from-[#f0c14b] to-[#f5d76e]" />
            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-black">
              Rating 78
            </span>
          </div>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f0c14b] text-lg font-bold text-black"
            aria-label="Boost rating"
          >
            +
          </button>
          <div className="flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1.5">
            <span className="text-[15px] leading-none text-[#5b9dff]">◆</span>
            <span className="text-sm font-semibold">420</span>
          </div>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7b61ff] text-lg font-bold text-white"
            aria-label="Add club points"
          >
            +
          </button>
        </div>

        <div className="phone-scroll flex gap-2 overflow-x-auto pb-1">
          {chips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium ${
                chip.active ? "bg-white text-black" : "bg-chip text-white"
              }`}
            >
              <ChipIcon type={chip.icon} />
              {chip.label}
            </button>
          ))}
        </div>
      </header>

      <main className="phone-scroll flex-1 overflow-y-auto px-4 pb-4 pt-3">
        {sections.map((section) => (
          <section key={section.title} className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[17px] font-semibold tracking-tight">{section.title}</h2>
              <button type="button" className="text-sm font-medium text-accent">
                {section.action}
              </button>
            </div>

            <div className="phone-scroll flex gap-3 overflow-x-auto pb-1">
              {section.cards.map((card) => (
                <Link
                  key={card.id}
                  href={`/communication?room=${card.id}`}
                  className="group relative h-[168px] w-[268px] shrink-0 overflow-hidden rounded-[22px] bg-cover bg-center"
                  style={{ backgroundImage: `url(${card.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20 transition group-hover:from-black/70" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                    <img
                      src={card.avatar}
                      alt={card.name}
                      className="mb-2 h-[72px] w-[72px] rounded-full object-cover ring-2 ring-white/80"
                    />
                    <div className="flex items-center gap-1">
                      <p className="text-[15px] font-semibold text-white">{card.name}</p>
                      {card.verified ? (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#2F80ED">
                          <path d="M12 2 14.4 4.1l3.2-.4 1.1 3.1 3.1 1.1-.4 3.2L23 12l-2.1 2.4.4 3.2-3.1 1.1-1.1 3.1-3.2-.4L12 22l-2.4-2.1-3.2.4-1.1-3.1-3.1-1.1.4-3.2L1 12l2.1-2.4-.4-3.2 3.1-1.1L6.9 2.2l3.2.4L12 2Zm-1.2 12.7 5.3-5.3-1.4-1.4-3.9 3.9-1.8-1.8-1.4 1.4 3.2 3.2Z" />
                        </svg>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-[13px] text-white/75">{card.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>

      <BottomNav />
    </div>
  );
}
