"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { getRoomConfig, pickJournalists, type StaffMember } from "@/lib/rooms";

function ProfileGroup({
  people,
  activeIndex = 0,
}: {
  people: StaffMember[];
  activeIndex?: number;
}) {
  const rows =
    people.length > 3
      ? [people.slice(0, Math.ceil(people.length / 2)), people.slice(Math.ceil(people.length / 2))]
      : [people];

  return (
    <div className="mt-14 flex w-full max-w-[340px] flex-col items-center gap-5 px-2">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex w-full items-start justify-center gap-3">
          {row.map((person, index) => {
            const absoluteIndex = rowIndex === 0 ? index : rows[0].length + index;
            const isActive = absoluteIndex === activeIndex;
            return (
              <div key={person.name} className="flex w-[72px] flex-col items-center text-center">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className={`mb-2 h-[64px] w-[64px] rounded-full object-cover ${
                    isActive ? "ring-[3px] ring-gold" : "ring-2 ring-white/30"
                  }`}
                  style={isActive ? { animation: "pulse-ring 2.2s ease-out infinite" } : undefined}
                />
                <p className="text-[12px] font-semibold leading-tight">{person.name.split(" ")[0]}</p>
                <p className="mt-0.5 text-[10px] leading-tight text-white/65">{person.role}</p>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

const fanGallery = [
  { name: "Marcus Webb", outlet: "Season Ticket", avatar: "/avatars/marcus.jpg" },
  { name: "Sofia Klein", outlet: "Ultras North", avatar: null },
  { name: "Tom Fletcher", outlet: "Away End", avatar: "/avatars/tom.jpg" },
  { name: "Aisha Khan", outlet: "Family Stand", avatar: "/avatars/aisha.jpg" },
  { name: "Luke Boyle", outlet: "Youth Wing", avatar: "/avatars/luke.jpg" },
];

export default function RoomScreen() {
  const searchParams = useSearchParams();
  const roomId = searchParams.get("room");
  const room = getRoomConfig(roomId);
  const isInternal = room.section === "internal";
  const isPress = room.section === "press";
  const isFans = room.section === "fans";

  const journalists = useMemo(
    () => (isPress ? pickJournalists(roomId ?? "david", 6) : []),
    [isPress, roomId],
  );

  return (
    <div
      className="relative min-h-dvh overflow-hidden bg-black bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${room.background})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/80" />

      <div className="relative z-10 flex min-h-dvh flex-col px-4 pb-5 pt-5">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h1 className="text-[22px] font-bold tracking-tight">{room.title}</h1>
            <p className="text-[13px] text-white/70">{room.subtitle}</p>
          </div>
          <Link
            href="/"
            className="rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur transition hover:bg-black/55"
          >
            Leave
          </Link>
        </div>

        <div className="flex flex-1 flex-col items-center pt-14">
          <div className="flex flex-col items-center">
            <img
              src="/avatars/you.jpg"
              alt="You"
              className="mb-3 h-[72px] w-[72px] rounded-full object-cover ring-2 ring-white/30"
            />
            <p className="text-[16px] font-semibold">You</p>
            <p className="text-[12px] text-white/65">First Team Manager</p>
            <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 ring-1 ring-white/20 backdrop-blur">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z" />
                <path d="M19 11a7 7 0 0 1-14 0" strokeLinecap="round" />
                <path d="M12 18v3M4 4l16 16" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {isInternal && room.staffGroup ? (
            <ProfileGroup people={room.staffGroup} />
          ) : isPress ? (
            <ProfileGroup people={journalists} />
          ) : (
            <div className="mt-10 flex flex-col items-center">
              <img
                src={room.speakerAvatar}
                alt={room.speakerName}
                className="mb-3 h-[72px] w-[72px] rounded-full object-cover ring-[3px] ring-gold"
                style={{ animation: "pulse-ring 2.2s ease-out infinite" }}
              />
              <p className="text-[16px] font-semibold">{room.speakerName}</p>
              <p className="text-[12px] text-white/65">{room.speakerRole}</p>
              <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-accent shadow-[0_8px_24px_rgba(47,128,237,0.45)]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 1 1-6 0V6a3 3 0 0 1 3-3Z" />
                  <path d="M19 11a7 7 0 0 1-14 0h2a5 5 0 0 0 10 0h2Z" />
                  <path d="M11 18.1V21h2v-2.9" />
                </svg>
              </div>
            </div>
          )}

          {isFans ? (
            <div className="mt-auto phone-scroll w-full overflow-x-auto pb-1 pt-8">
              <div className="flex min-w-max gap-4 px-1">
                {fanGallery.map((person) => (
                  <div key={person.name} className="flex w-[72px] flex-col items-center text-center">
                    {person.avatar ? (
                      <img
                        src={person.avatar}
                        alt={person.name}
                        className="mb-2 h-[58px] w-[58px] rounded-full object-cover ring-1 ring-white/25"
                      />
                    ) : (
                      <div className="mb-2 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white/70 ring-1 ring-white/25">
                        SK
                      </div>
                    )}
                    <p className="truncate text-[12px] font-semibold leading-tight">{person.name.split(" ")[0]}</p>
                    <p className="truncate text-[10px] text-white/55">{person.outlet}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
