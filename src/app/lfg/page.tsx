"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Search,
  Filter,
  Plus,
  Mic,
  MicOff,
  Users,
  Clock,
  ChevronDown,
  Gamepad2,
  X,
  MapPin,
  Volume2,
  Target,
} from "lucide-react";

const games = ["All Games", "Valorant", "League of Legends", "Mobile Legends", "PUBG Mobile", "Apex Legends", "Genshin Impact"];
const ranks = ["Any Rank", "Iron", "Bronze", "Silver", "Gold", "Platinum", "Diamond", "Ascendant", "Immortal", "Radiant"];
const regions = ["All Regions", "Japan", "Korea", "Philippines", "Vietnam", "Australia", "Indonesia", "SEA"];
const playStyles = ["Any Style", "Casual", "Competitive", "Scrims", "Ranked Grind"];

interface LFGPost {
  id: number;
  game: string;
  rank: string;
  region: string;
  mode: string;
  playersNeeded: string;
  currentPlayers: number;
  maxPlayers: number;
  voiceChat: boolean;
  host: string;
  hostAvatar: string;
  message: string;
  timePosted: string;
  expires: string;
  playStyle: string;
  tags: string[];
}

const lfgPosts: LFGPost[] = [
  {
    id: 1,
    game: "Valorant",
    rank: "Diamond+",
    region: "Japan",
    mode: "Ranked",
    playersNeeded: "2 more",
    currentPlayers: 3,
    maxPlayers: 5,
    voiceChat: true,
    host: "xKaiju",
    hostAvatar: "🎯",
    message: "Pushing to Immortal tonight. Need solid duelist and controller. Comms required.",
    timePosted: "3m ago",
    expires: "57m left",
    playStyle: "Competitive",
    tags: ["No Toxicity", "Discord Req"],
  },
  {
    id: 2,
    game: "Mobile Legends",
    rank: "Mythic",
    region: "Indonesia",
    mode: "Ranked",
    playersNeeded: "1 more",
    currentPlayers: 4,
    maxPlayers: 5,
    voiceChat: true,
    host: "RifqiID",
    hostAvatar: "📱",
    message: "Mythic push, need roamer or gold laner. Chill vibes only.",
    timePosted: "8m ago",
    expires: "52m left",
    playStyle: "Competitive",
    tags: ["Chill Vibes"],
  },
  {
    id: 3,
    game: "Apex Legends",
    rank: "Master+",
    region: "Australia",
    mode: "Ranked",
    playersNeeded: "1 more",
    currentPlayers: 2,
    maxPlayers: 3,
    voiceChat: false,
    host: "AceHunter",
    hostAvatar: "🦅",
    message: "Pred grind. Need aggressive fragger. Must have mic for callouts.",
    timePosted: "12m ago",
    expires: "48m left",
    playStyle: "Competitive",
    tags: ["Tryhard", "Pred Push"],
  },
  {
    id: 4,
    game: "League of Legends",
    rank: "Platinum",
    region: "Korea",
    mode: "Ranked",
    playersNeeded: "3 more",
    currentPlayers: 2,
    maxPlayers: 5,
    voiceChat: true,
    host: "SakuraGG",
    hostAvatar: "⚔️",
    message: "Climbing from Plat to Diamond. Looking for mid, jungle, and ADC mains.",
    timePosted: "15m ago",
    expires: "45m left",
    playStyle: "Ranked Grind",
    tags: ["Climbing", "KR Server"],
  },
  {
    id: 5,
    game: "Valorant",
    rank: "Gold",
    region: "Philippines",
    mode: "Casual",
    playersNeeded: "2 more",
    currentPlayers: 3,
    maxPlayers: 5,
    voiceChat: false,
    host: "MarkPH",
    hostAvatar: "🎮",
    message: "Just vibing, playing unrated and spike rush. All welcome!",
    timePosted: "22m ago",
    expires: "38m left",
    playStyle: "Casual",
    tags: ["No Pressure", "Fun"],
  },
  {
    id: 6,
    game: "PUBG Mobile",
    rank: "Conqueror",
    region: "Vietnam",
    mode: "Scrims",
    playersNeeded: "2 more",
    currentPlayers: 2,
    maxPlayers: 4,
    voiceChat: true,
    host: "NamVT",
    hostAvatar: "🔫",
    message: "Scrim practice for upcoming tournament. Need IGL and support.",
    timePosted: "5m ago",
    expires: "55m left",
    playStyle: "Scrims",
    tags: ["Tournament Prep", "Serious"],
  },
];

export default function LFGPage() {
  const [selectedGame, setSelectedGame] = useState("All Games");
  const [selectedRank, setSelectedRank] = useState("Any Rank");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");
  const [selectedStyle, setSelectedStyle] = useState("Any Style");
  const [voiceOnly, setVoiceOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<"active" | "recent">("active");

  const filtered = lfgPosts.filter((post) => {
    if (selectedGame !== "All Games" && post.game !== selectedGame) return false;
    if (selectedRegion !== "All Regions" && post.region !== selectedRegion) return false;
    if (selectedStyle !== "Any Style" && post.playStyle !== selectedStyle) return false;
    if (voiceOnly && !post.voiceChat) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-squad-500" />
              <h1 className="text-lg font-bold text-text-primary">
                Looking For Group
              </h1>
            </div>
            <Button variant="neon" size="sm">
              <Plus className="w-4 h-4" />
              Create Post
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Filter Bar */}
        <Card variant="default" className="p-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            {/* Game Filter */}
            <div className="relative">
              <select
                value={selectedGame}
                onChange={(e) => setSelectedGame(e.target.value)}
                className="appearance-none bg-surface-lighter border border-border-subtle text-text-primary text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-squad-500/50 cursor-pointer"
              >
                {games.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>

            {/* Rank Filter */}
            <div className="relative">
              <select
                value={selectedRank}
                onChange={(e) => setSelectedRank(e.target.value)}
                className="appearance-none bg-surface-lighter border border-border-subtle text-text-primary text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-squad-500/50 cursor-pointer"
              >
                {ranks.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>

            {/* Region Filter */}
            <div className="relative">
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="appearance-none bg-surface-lighter border border-border-subtle text-text-primary text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-squad-500/50 cursor-pointer"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>

            {/* Play Style Filter */}
            <div className="relative">
              <select
                value={selectedStyle}
                onChange={(e) => setSelectedStyle(e.target.value)}
                className="appearance-none bg-surface-lighter border border-border-subtle text-text-primary text-sm rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-squad-500/50 cursor-pointer"
              >
                {playStyles.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>

            {/* Voice Chat Toggle */}
            <button
              onClick={() => setVoiceOnly(!voiceOnly)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-all ${
                voiceOnly
                  ? "bg-squad-500/10 border-squad-500/30 text-squad-400"
                  : "bg-surface-lighter border-border-subtle text-text-secondary hover:text-text-primary"
              }`}
            >
              {voiceOnly ? (
                <Mic className="w-4 h-4" />
              ) : (
                <MicOff className="w-4 h-4" />
              )}
              Voice Chat
            </button>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-3 py-2 rounded-lg text-sm bg-surface-lighter border border-border-subtle text-text-secondary"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 p-1 bg-surface rounded-lg border border-border-subtle w-fit">
          {(["active", "recent"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-squad-500/10 text-squad-400 border border-squad-500/20"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {tab === "active" ? "Active Posts" : "Recent"}
            </button>
          ))}
        </div>

        {/* LFG Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Card variant="glow" className="p-5 h-full flex flex-col">
                  {/* Post Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Gamepad2 className="w-4 h-4 text-squad-400" />
                      <span className="font-bold text-text-primary">
                        {post.game}
                      </span>
                    </div>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-squad-500/10 text-squad-400">
                      {post.mode}
                    </span>
                  </div>

                  {/* Message */}
                  <p className="text-sm text-text-secondary mb-3 leading-relaxed">
                    {post.message}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded bg-surface-lighter text-text-muted border border-border-subtle"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                    <div className="flex items-center gap-1.5 text-text-muted">
                      <Target className="w-3 h-3" />
                      <span>{post.rank}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-text-muted">
                      <MapPin className="w-3 h-3" />
                      <span>{post.region}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-text-muted">
                      <Users className="w-3 h-3" />
                      <span>
                        {post.currentPlayers}/{post.maxPlayers} players
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-text-muted">
                      {post.voiceChat ? (
                        <Volume2 className="w-3 h-3 text-success" />
                      ) : (
                        <MicOff className="w-3 h-3" />
                      )}
                      <span>{post.voiceChat ? "Voice" : "No Voice"}</span>
                    </div>
                  </div>

                  {/* Player Slots */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: post.maxPlayers }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center text-xs ${
                          idx < post.currentPlayers
                            ? "bg-squad-500/10 border-squad-500/30 text-squad-400"
                            : "bg-surface-lighter border-border-subtle text-text-muted"
                        }`}
                      >
                        {idx === 0 ? post.hostAvatar : idx < post.currentPlayers ? "P" : "?"}
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-border-subtle">
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <div className="w-6 h-6 rounded bg-surface-lighter border border-border-subtle flex items-center justify-center text-xs">
                        {post.hostAvatar}
                      </div>
                      <span>{post.host}</span>
                      <span>|</span>
                      <Clock className="w-3 h-3" />
                      <span>{post.timePosted}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-squad-400">{post.expires}</span>
                      <Button variant="neon" size="sm" className="h-7 text-xs px-3">
                        Join
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <h3 className="text-lg font-bold text-text-primary mb-2">
              No posts found
            </h3>
            <p className="text-text-muted text-sm mb-4">
              Try adjusting your filters or create a new LFG post.
            </p>
            <Button variant="neon">
              <Plus className="w-4 h-4" />
              Create Post
            </Button>
          </div>
        )}
      </div>

      {/* FAB for mobile */}
      <div className="fixed bottom-6 right-6 md:hidden">
        <Button
          variant="neon"
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg shadow-squad-500/30"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
