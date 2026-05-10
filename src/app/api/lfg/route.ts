import { NextResponse } from "next/server";

const lfgPosts = [
  {
    id: 1,
    game: "Valorant",
    rank: "Diamond+",
    region: "Japan",
    mode: "Ranked",
    playersNeeded: 2,
    currentPlayers: 3,
    maxPlayers: 5,
    voiceChat: true,
    host: "xKaiju",
    hostAvatar: "🎯",
    message: "Pushing to Immortal tonight. Need solid duelist and controller. Comms required.",
    timePosted: "2026-05-10T18:00:00Z",
    expires: "2026-05-10T19:00:00Z",
    playStyle: "Competitive",
    tags: ["No Toxicity", "Discord Req"],
  },
  {
    id: 2,
    game: "Mobile Legends",
    rank: "Mythic",
    region: "Indonesia",
    mode: "Ranked",
    playersNeeded: 1,
    currentPlayers: 4,
    maxPlayers: 5,
    voiceChat: true,
    host: "RifqiID",
    hostAvatar: "📱",
    message: "Mythic push, need roamer or gold laner. Chill vibes only.",
    timePosted: "2026-05-10T17:30:00Z",
    expires: "2026-05-10T18:30:00Z",
    playStyle: "Competitive",
    tags: ["Chill Vibes"],
  },
  {
    id: 3,
    game: "Apex Legends",
    rank: "Master+",
    region: "Australia",
    mode: "Ranked",
    playersNeeded: 1,
    currentPlayers: 2,
    maxPlayers: 3,
    voiceChat: false,
    host: "AceHunter",
    hostAvatar: "🦅",
    message: "Pred grind. Need aggressive fragger. Must have mic for callouts.",
    timePosted: "2026-05-10T17:00:00Z",
    expires: "2026-05-10T18:00:00Z",
    playStyle: "Competitive",
    tags: ["Tryhard", "Pred Push"],
  },
  {
    id: 4,
    game: "League of Legends",
    rank: "Platinum",
    region: "Korea",
    mode: "Ranked",
    playersNeeded: 3,
    currentPlayers: 2,
    maxPlayers: 5,
    voiceChat: true,
    host: "SakuraGG",
    hostAvatar: "⚔️",
    message: "Climbing from Plat to Diamond. Looking for mid, jungle, and ADC mains.",
    timePosted: "2026-05-10T16:30:00Z",
    expires: "2026-05-10T17:30:00Z",
    playStyle: "Ranked Grind",
    tags: ["Climbing", "KR Server"],
  },
  {
    id: 5,
    game: "Valorant",
    rank: "Gold",
    region: "Philippines",
    mode: "Casual",
    playersNeeded: 2,
    currentPlayers: 3,
    maxPlayers: 5,
    voiceChat: false,
    host: "MarkPH",
    hostAvatar: "🎮",
    message: "Just vibing, playing unrated and spike rush. All welcome!",
    timePosted: "2026-05-10T16:00:00Z",
    expires: "2026-05-10T17:00:00Z",
    playStyle: "Casual",
    tags: ["No Pressure", "Fun"],
  },
  {
    id: 6,
    game: "PUBG Mobile",
    rank: "Conqueror",
    region: "Vietnam",
    mode: "Scrims",
    playersNeeded: 2,
    currentPlayers: 2,
    maxPlayers: 4,
    voiceChat: true,
    host: "NamVT",
    hostAvatar: "🔫",
    message: "Scrim practice for upcoming tournament. Need IGL and support.",
    timePosted: "2026-05-10T17:45:00Z",
    expires: "2026-05-10T18:45:00Z",
    playStyle: "Scrims",
    tags: ["Tournament Prep", "Serious"],
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    data: lfgPosts,
    total: lfgPosts.length,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const newPost = {
      id: lfgPosts.length + 1,
      ...body,
      currentPlayers: 1,
      timePosted: new Date().toISOString(),
      expires: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        data: newPost,
        message: "LFG post created successfully",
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
