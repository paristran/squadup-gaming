"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  Plus,
  Gamepad2,
  MapPin,
  Trophy,
  MessageCircle,
  Shield,
  ChevronRight,
  Settings,
  Crown,
  Star,
  Clock,
  Mic,
  Swords,
  MoreHorizontal,
  Search,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const mySquads = [
  {
    id: 1,
    name: "Neon Vanguard",
    game: "Valorant",
    members: 5,
    maxMembers: 5,
    rank: "Diamond",
    region: "Japan",
    status: "active",
    description: "Sweaty ranked grind. Diamond to Immortal push.",
    winRate: 64,
    matchesPlayed: 142,
    lastActive: "2m ago",
    color: "#06b6d4",
    role: "Captain",
    avatars: ["🎯", "⚔️", "🎮", "🦅", "💎"],
  },
  {
    id: 2,
    name: "Rising Storm",
    game: "Mobile Legends",
    members: 4,
    maxMembers: 5,
    rank: "Mythic",
    region: "Indonesia",
    status: "active",
    description: "Chill Mythic squad. Weekly scrims and ranked.",
    winRate: 58,
    matchesPlayed: 89,
    lastActive: "15m ago",
    color: "#3b82f6",
    role: "Member",
    avatars: ["📱", "🎯", "⚔️", "🎮"],
  },
  {
    id: 3,
    name: "APAC Wolves",
    game: "League of Legends",
    members: 3,
    maxMembers: 5,
    rank: "Platinum",
    region: "Korea",
    status: "recruiting",
    description: "Looking for mid and jungle mains. Plat+ only.",
    winRate: 52,
    matchesPlayed: 34,
    lastActive: "1h ago",
    color: "#a855f7",
    role: "Captain",
    avatars: ["⚔️", "🎮", "💎"],
  },
];

const discoverSquads = [
  {
    id: 4,
    name: "Dragon Strike",
    game: "Valorant",
    members: 4,
    maxMembers: 5,
    rank: "Ascendant",
    region: "Philippines",
    description: "Competitive Valorant squad. Tournament prep.",
    winRate: 61,
    color: "#ef4444",
    avatars: ["🎯", "🎮", "🦅", "💎"],
  },
  {
    id: 5,
    name: "Midnight Ops",
    game: "Apex Legends",
    members: 2,
    maxMembers: 3,
    rank: "Master",
    region: "Australia",
    description: "Predator grind duo looking for third.",
    winRate: 55,
    color: "#f59e0b",
    avatars: ["🦅", "🎮"],
  },
  {
    id: 6,
    name: "Shadow Clan",
    game: "PUBG Mobile",
    members: 3,
    maxMembers: 4,
    rank: "Conqueror",
    region: "Vietnam",
    description: "Tournament team. Serious players only.",
    winRate: 67,
    color: "#22c55e",
    avatars: ["🔫", "🎯", "⚔️"],
  },
  {
    id: 7,
    name: "Celestial",
    game: "Genshin Impact",
    members: 8,
    maxMembers: 10,
    rank: "AR 58+",
    region: "SEA",
    description: "Co-op abyss and domains. Chill vibes.",
    winRate: 0,
    color: "#a855f7",
    avatars: ["✨", "🎮", "💎", "📱", "⚔️", "🎯", "🦅", "🔫"],
  },
];

const squadMembers = [
  { name: "ShadowStrike", rank: "Diamond 2", game: "Valorant", role: "Captain", avatar: "🎯", status: "online" },
  { name: "xKaiju", rank: "Diamond 3", game: "Valorant", role: "Vice Captain", avatar: "🎮", status: "in-match" },
  { name: "SakuraGG", rank: "Diamond 1", game: "Valorant", role: "Member", avatar: "⚔️", status: "online" },
  { name: "JinWoo", rank: "Ascendant 3", game: "Valorant", role: "Member", avatar: "💎", status: "offline" },
  { name: "AceHunter", rank: "Diamond 1", game: "Valorant", role: "Member", avatar: "🦅", status: "online" },
];

export default function SquadsPage() {
  const [selectedSquad, setSelectedSquad] = useState(mySquads[0]);
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-squad-500" />
              <h1 className="text-lg font-bold text-text-primary">Squads</h1>
            </div>
            <Button variant="neon" size="sm">
              <Plus className="w-4 h-4" />
              Create Squad
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* My Squads */}
        <section>
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-squad-400" />
            My Squads
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {mySquads.map((squad, i) => (
              <motion.div
                key={squad.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Card
                  variant="glow"
                  className={`p-5 cursor-pointer ${
                    selectedSquad.id === squad.id
                      ? "ring-1 ring-squad-500/40"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedSquad(squad);
                    setShowDetail(true);
                  }}
                >
                  {/* Squad Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm border"
                        style={{
                          background: `${squad.color}15`,
                          borderColor: `${squad.color}30`,
                        }}
                      >
                        <Users className="w-4 h-4" style={{ color: squad.color }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-text-primary text-sm">
                          {squad.name}
                        </h3>
                        <p className="text-xs text-text-muted">{squad.role}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        squad.status === "active"
                          ? "bg-success/10 text-success"
                          : "bg-squad-500/10 text-squad-400"
                      }`}
                    >
                      {squad.status === "active" ? "Active" : "Recruiting"}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-text-secondary mb-3">
                    {squad.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="text-xs px-2 py-0.5 rounded bg-surface-lighter text-text-muted border border-border-subtle flex items-center gap-1">
                      <Gamepad2 className="w-3 h-3" />
                      {squad.game}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-surface-lighter text-text-muted border border-border-subtle flex items-center gap-1">
                      <Trophy className="w-3 h-3" />
                      {squad.rank}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-surface-lighter text-text-muted border border-border-subtle flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {squad.region}
                    </span>
                  </div>

                  {/* Avatar Stack */}
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {squad.avatars.slice(0, 5).map((avatar, idx) => (
                        <div
                          key={idx}
                          className="w-7 h-7 rounded-lg bg-surface-lighter border-2 border-surface flex items-center justify-center text-xs"
                        >
                          {avatar}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-text-muted">
                      {squad.members}/{squad.maxMembers}
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-border-subtle">
                    <div className="text-center">
                      <p className="text-xs text-text-muted">Win Rate</p>
                      <p className="text-sm font-bold text-text-primary">
                        {squad.winRate}%
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-text-muted">Matches</p>
                      <p className="text-sm font-bold text-text-primary">
                        {squad.matchesPlayed}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-text-muted">Last Active</p>
                      <p className="text-sm font-bold text-text-primary">
                        {squad.lastActive}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* Create Squad Card */}
            <Card
              variant="default"
              className="p-5 flex flex-col items-center justify-center border-dashed border-border-subtle hover:border-squad-500/30 cursor-pointer transition-all group min-h-[200px]"
            >
              <div className="w-12 h-12 rounded-xl bg-squad-500/10 border border-squad-500/20 flex items-center justify-center mb-3 group-hover:bg-squad-500/20 transition-colors">
                <Plus className="w-6 h-6 text-squad-400" />
              </div>
              <h3 className="font-bold text-text-primary mb-1">Create Squad</h3>
              <p className="text-xs text-text-muted text-center">
                Start your own squad and recruit players
              </p>
            </Card>
          </div>
        </section>

        {/* Discover Squads */}
        <section>
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            Discover Squads
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {discoverSquads.map((squad, i) => (
              <motion.div
                key={squad.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Card variant="glow" className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm border"
                        style={{
                          background: `${squad.color}15`,
                          borderColor: `${squad.color}30`,
                        }}
                      >
                        <Users className="w-4 h-4" style={{ color: squad.color }} />
                      </div>
                      <h3 className="font-bold text-text-primary text-sm">
                        {squad.name}
                      </h3>
                    </div>
                    <span className="text-xs text-text-muted">
                      {squad.members}/{squad.maxMembers}
                    </span>
                  </div>

                  <p className="text-xs text-text-secondary mb-3">
                    {squad.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="text-xs px-2 py-0.5 rounded bg-surface-lighter text-text-muted border border-border-subtle flex items-center gap-1">
                      <Gamepad2 className="w-3 h-3" />
                      {squad.game}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-surface-lighter text-text-muted border border-border-subtle flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {squad.region}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {squad.avatars.slice(0, 4).map((avatar, idx) => (
                        <div
                          key={idx}
                          className="w-6 h-6 rounded-lg bg-surface-lighter border-2 border-surface flex items-center justify-center text-xs"
                        >
                          {avatar}
                        </div>
                      ))}
                    </div>
                    <Button variant="neon" size="sm" className="h-7 text-xs px-3">
                      Request to Join
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Squad Detail (shown when squad is selected) */}
        <AnimatePresence>
          {showDetail && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card variant="glow" className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border"
                      style={{
                        background: `${selectedSquad.color}15`,
                        borderColor: `${selectedSquad.color}30`,
                      }}
                    >
                      <Users
                        className="w-6 h-6"
                        style={{ color: selectedSquad.color }}
                      />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-text-primary">
                        {selectedSquad.name}
                      </h2>
                      <p className="text-sm text-text-muted">
                        {selectedSquad.game} — {selectedSquad.region}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                    <button
                      onClick={() => setShowDetail(false)}
                      className="p-2 text-text-muted hover:text-text-primary"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Members */}
                  <div className="lg:col-span-2">
                    <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
                      Members ({squadMembers.length})
                    </h3>
                    <div className="space-y-2">
                      {squadMembers.map((member) => (
                        <div
                          key={member.name}
                          className="flex items-center gap-3 p-3 rounded-lg bg-surface-lighter border border-border-subtle hover:border-squad-500/20 transition-all"
                        >
                          <div className="relative">
                            <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center">
                              {member.avatar}
                            </div>
                            <div
                              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface-lighter ${
                                member.status === "online" ||
                                member.status === "in-match"
                                  ? "bg-success"
                                  : "bg-text-muted"
                              }`}
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-sm text-text-primary">
                                {member.name}
                              </p>
                              {member.role === "Captain" && (
                                <Crown className="w-3 h-3 text-yellow-400" />
                              )}
                            </div>
                            <p className="text-xs text-text-muted">
                              {member.rank} — {member.game}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full ${
                                member.status === "online"
                                  ? "bg-success/10 text-success"
                                  : member.status === "in-match"
                                  ? "bg-accent-red/10 text-accent-red"
                                  : "bg-text-muted/10 text-text-muted"
                              }`}
                            >
                              {member.status === "in-match"
                                ? "In Match"
                                : member.status === "online"
                                ? "Online"
                                : "Offline"}
                            </span>
                            {(member.status === "online" ||
                              member.status === "in-match") && (
                              <button className="p-1.5 rounded-lg hover:bg-squad-500/10 text-squad-400 transition-colors">
                                <MessageCircle className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-4">
                    {/* Upcoming Matches */}
                    <div>
                      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
                        Upcoming Matches
                      </h3>
                      <div className="space-y-2">
                        <div className="p-3 rounded-lg bg-surface-lighter border border-border-subtle">
                          <div className="flex items-center gap-2 mb-1">
                            <Swords className="w-3 h-3 text-accent-red" />
                            <span className="text-xs font-semibold text-accent-red">
                              Scrims
                            </span>
                          </div>
                          <p className="text-sm font-medium text-text-primary">
                            vs. Dragon Strike
                          </p>
                          <p className="text-xs text-text-muted">
                            Today, 8:00 PM JST
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-surface-lighter border border-border-subtle">
                          <div className="flex items-center gap-2 mb-1">
                            <Trophy className="w-3 h-3 text-yellow-400" />
                            <span className="text-xs font-semibold text-yellow-400">
                              Tournament
                            </span>
                          </div>
                          <p className="text-sm font-medium text-text-primary">
                            APAC Valorant Cup
                          </p>
                          <p className="text-xs text-text-muted">
                            May 20, 2026
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Chat Preview */}
                    <div>
                      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
                        Squad Chat
                      </h3>
                      <div className="p-3 rounded-lg bg-surface-lighter border border-border-subtle space-y-2">
                        <div className="flex items-start gap-2">
                          <span className="text-xs">🎯</span>
                          <div>
                            <p className="text-xs">
                              <span className="font-semibold text-text-primary">
                                ShadowStrike
                              </span>{" "}
                              <span className="text-text-muted">5m ago</span>
                            </p>
                            <p className="text-xs text-text-secondary">
                              Who&apos;s on for ranked tonight?
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-xs">🎮</span>
                          <div>
                            <p className="text-xs">
                              <span className="font-semibold text-text-primary">
                                xKaiju
                              </span>{" "}
                              <span className="text-text-muted">3m ago</span>
                            </p>
                            <p className="text-xs text-text-secondary">
                              I&apos;m in. Let&apos;s grind!
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full text-xs"
                        >
                          <MessageCircle className="w-3 h-3" />
                          Open Chat
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
