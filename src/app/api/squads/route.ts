import { NextResponse } from "next/server";

const squads = [
  {
    id: 1,
    name: "Neon Vanguard",
    game: "Valorant",
    members: [
      { name: "ShadowStrike", rank: "Diamond 2", role: "Captain", status: "online" },
      { name: "xKaiju", rank: "Diamond 3", role: "Vice Captain", status: "in-match" },
      { name: "SakuraGG", rank: "Diamond 1", role: "Member", status: "online" },
      { name: "JinWoo", rank: "Ascendant 3", role: "Member", status: "offline" },
      { name: "AceHunter", rank: "Diamond 1", role: "Member", status: "online" },
    ],
    maxMembers: 5,
    rank: "Diamond",
    region: "Japan",
    status: "active",
    description: "Sweaty ranked grind. Diamond to Immortal push.",
    winRate: 64,
    matchesPlayed: 142,
    lastActive: "2026-05-10T18:00:00Z",
  },
  {
    id: 2,
    name: "Rising Storm",
    game: "Mobile Legends",
    members: [
      { name: "RifqiID", rank: "Mythic", role: "Captain", status: "online" },
      { name: "ShadowStrike", rank: "Mythic", role: "Member", status: "online" },
      { name: "BudiGg", rank: "Mythic", role: "Member", status: "offline" },
      { name: "AgusML", rank: "Legend", role: "Member", status: "online" },
    ],
    maxMembers: 5,
    rank: "Mythic",
    region: "Indonesia",
    status: "active",
    description: "Chill Mythic squad. Weekly scrims and ranked.",
    winRate: 58,
    matchesPlayed: 89,
    lastActive: "2026-05-10T17:30:00Z",
  },
  {
    id: 3,
    name: "APAC Wolves",
    game: "League of Legends",
    members: [
      { name: "ShadowStrike", rank: "Platinum 1", role: "Captain", status: "online" },
      { name: "SakuraGG", rank: "Platinum 2", role: "Member", status: "offline" },
      { name: "JinWoo", rank: "Gold 1", role: "Member", status: "online" },
    ],
    maxMembers: 5,
    rank: "Platinum",
    region: "Korea",
    status: "recruiting",
    description: "Looking for mid and jungle mains. Plat+ only.",
    winRate: 52,
    matchesPlayed: 34,
    lastActive: "2026-05-10T16:00:00Z",
  },
  {
    id: 4,
    name: "Dragon Strike",
    game: "Valorant",
    members: [
      { name: "DragonPH", rank: "Ascendant 1", role: "Captain", status: "online" },
      { name: "MarkPH", rank: "Diamond 3", role: "Member", status: "online" },
      { name: "KyleGG", rank: "Ascendant 2", role: "Member", status: "offline" },
      { name: "RicoML", rank: "Diamond 1", role: "Member", status: "in-match" },
    ],
    maxMembers: 5,
    rank: "Ascendant",
    region: "Philippines",
    status: "recruiting",
    description: "Competitive Valorant squad. Tournament prep.",
    winRate: 61,
    matchesPlayed: 67,
    lastActive: "2026-05-10T17:00:00Z",
  },
  {
    id: 5,
    name: "Midnight Ops",
    game: "Apex Legends",
    members: [
      { name: "AceHunter", rank: "Master", role: "Captain", status: "online" },
      { name: "NightOwl", rank: "Diamond", role: "Member", status: "offline" },
    ],
    maxMembers: 3,
    rank: "Master",
    region: "Australia",
    status: "recruiting",
    description: "Predator grind duo looking for third.",
    winRate: 55,
    matchesPlayed: 45,
    lastActive: "2026-05-10T15:00:00Z",
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    data: squads,
    total: squads.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const newSquad = {
      id: squads.length + 1,
      ...body,
      members: [
        { name: body.captain || "You", rank: "Unranked", role: "Captain", status: "online" },
      ],
      maxMembers: body.maxMembers || 5,
      status: "recruiting",
      winRate: 0,
      matchesPlayed: 0,
      lastActive: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        data: newSquad,
        message: "Squad created successfully",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }
}
