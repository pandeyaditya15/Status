export type RoomSection = "press" | "fans" | "internal";

export type Briefing = {
  name: string;
  role: string;
  avatar: string;
  paragraphs: string[];
};

export type StaffMember = {
  name: string;
  role: string;
  avatar: string;
};

export type RoomConfig = {
  section: RoomSection;
  background: string;
  title: string;
  subtitle: string;
  cta: string;
  speakerName: string;
  speakerRole: string;
  speakerAvatar: string;
  briefing: Briefing;
  staffGroup?: StaffMember[];
};

const rooms: Record<string, RoomConfig> = {
  david: {
    section: "press",
    background: "/conference.png",
    title: "Press Hall 1",
    subtitle: "Northbridge United",
    cta: "Enter Press Hall",
    speakerName: "Elena Hart",
    speakerRole: "Senior Football Correspondent",
    speakerAvatar: "/avatars/elena.jpg",
    briefing: {
      name: "Sarah Mitchell",
      role: "Head of Communications",
      avatar: "/avatars/sarah.jpg",
      paragraphs: [
        "The fee leak hit social before we were ready. The board wants one voice — yours.",
        "The journalists will push transfer figures and dressing-room unrest. Stick to the club line and give them nothing they can twist.",
      ],
    },
  },
  "press-2": {
    section: "press",
    background: "/press.jpg",
    title: "Press Hall 2",
    subtitle: "Northbridge United",
    cta: "Enter Press Hall",
    speakerName: "Elena Hart",
    speakerRole: "Senior Football Correspondent",
    speakerAvatar: "/avatars/elena.jpg",
    briefing: {
      name: "Sarah Mitchell",
      role: "Head of Communications",
      avatar: "/avatars/sarah.jpg",
      paragraphs: [
        "BBC Sport is running a piece on recruitment strategy. They already have sources outside the club.",
        "Expect questions on January targets and academy pathways. Stay factual, stay calm, and shut down speculation early.",
      ],
    },
  },
  james: {
    section: "fans",
    background: "/fans.png",
    title: "Fan Zone",
    subtitle: "Northbridge United",
    cta: "Enter Fan Zone",
    speakerName: "James Reid",
    speakerRole: "Fan Campaign Lead",
    speakerAvatar: "/avatars/james.jpg",
    briefing: {
      name: "Chris Dalton",
      role: "Host",
      avatar: "/avatars/tom.jpg",
      paragraphs: [
        "The supporters are restless after the transfer window — they want honesty, not spin.",
        "You'll take questions live in the Fan Zone. Stay warm, stay clear, and bring them with you.",
      ],
    },
  },
  "fan-2": {
    section: "fans",
    background: "/fans.png",
    title: "Fan Zone",
    subtitle: "Northbridge United",
    cta: "Enter Fan Zone",
    speakerName: "Priya Thakur",
    speakerRole: "Supporters Trust",
    speakerAvatar: "/avatars/aisha.jpg",
    briefing: {
      name: "Chris Dalton",
      role: "Host",
      avatar: "/avatars/tom.jpg",
      paragraphs: [
        "The Supporters Trust wants answers on ticket pricing and matchday experience — this one will be emotional.",
        "Listen first, then land the message: the club hears them, and change is already in motion.",
      ],
    },
  },
  staff: {
    section: "internal",
    background: "/tactics.png",
    title: "Tactics Room",
    subtitle: "Northbridge United",
    cta: "Enter Tactics Room",
    speakerName: "Mark Ellis",
    speakerRole: "Club Secretary",
    speakerAvatar: "/avatars/staff.jpg",
    briefing: {
      name: "Nina Okonkwo",
      role: "Coordination Officer",
      avatar: "/avatars/aisha.jpg",
      paragraphs: [
        "Staff need a clear line before training tomorrow. Rumours are already moving through the building.",
        "You'll sync with the department lead inside. Keep it tight — decisions only, no open speculation.",
      ],
    },
    staffGroup: [
      { name: "Mark Ellis", role: "Club Secretary", avatar: "/avatars/staff.jpg" },
      { name: "Helen Brooks", role: "Media Officer", avatar: "/avatars/sarah.jpg" },
      { name: "Tom Vargas", role: "Analyst", avatar: "/avatars/marcus.jpg" },
    ],
  },
  "staff-2": {
    section: "internal",
    background: "/medical.png",
    title: "Medical Suite",
    subtitle: "Northbridge United",
    cta: "Enter Medical Suite",
    speakerName: "Helen Brooks",
    speakerRole: "Media Officer",
    speakerAvatar: "/avatars/sarah.jpg",
    briefing: {
      name: "Nina Okonkwo",
      role: "Coordination Officer",
      avatar: "/avatars/aisha.jpg",
      paragraphs: [
        "Medical want alignment before any public comment on the injury list leaks.",
        "Confirm recovery timelines with the suite, then lock the message — no names leave that room early.",
      ],
    },
    staffGroup: [
      { name: "Helen Brooks", role: "Media Officer", avatar: "/avatars/sarah.jpg" },
      { name: "Dr. Patel", role: "Club Doctor", avatar: "/avatars/elena.jpg" },
      { name: "Sam Rivera", role: "Physio", avatar: "/avatars/david.jpg" },
    ],
  },
};

export const journalists: StaffMember[] = [
  { name: "Elena Hart", role: "Sky Sports FC", avatar: "/avatars/elena.jpg" },
  { name: "Marcus Webb", role: "The Times", avatar: "/avatars/marcus.jpg" },
  { name: "Sofia Klein", role: "Mirror Sport", avatar: "/avatars/sarah.jpg" },
  { name: "Tom Fletcher", role: "TalkSport", avatar: "/avatars/tom.jpg" },
  { name: "Aisha Khan", role: "Guardian FC", avatar: "/avatars/aisha.jpg" },
  { name: "Luke Boyle", role: "Daily Mail", avatar: "/avatars/luke.jpg" },
];

export function getRoomConfig(id?: string | null): RoomConfig {
  if (id && rooms[id]) return rooms[id];
  return rooms.david;
}

export function pickJournalists(seed: string, max = 6): StaffMember[] {
  const shuffled = [...journalists].sort((a, b) => {
    const ha = hash(`${seed}:${a.name}`);
    const hb = hash(`${seed}:${b.name}`);
    return ha - hb;
  });
  const count = 2 + (hash(seed) % Math.min(5, max - 1)); // 2..6
  return shuffled.slice(0, Math.min(count, max));
}

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h * 31 + value.charCodeAt(i)) >>> 0;
  }
  return h;
}
