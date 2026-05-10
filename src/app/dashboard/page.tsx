"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Home,
  Users,
  Search,
  Trophy,
  BarChart3,
  MessageCircle,
  User,
  Gamepad2,
  Bell,
  Settings,
  ChevronRight,
  Clock,
  Flame,
  Target,
  TrendingUp,
  Zap,
  Mic,
  Star,
  Globe,
  Menu,
  X,
} from "lucide-react";

const sidebarLinks = [
  { icon: Home, label: "Feed", href: "/dashboard", active: true },
  { icon: Users, label: "Squads", href: "/squads" },
  { icon: Search, label: "LFG", href: "/lfg" },
  { icon: Trophy, label: "Tournaments", href: "/tournaments" },
  { icon: BarChart3, label: "Stats", href: "/stats" },
  { icon: MessageCircle, label: "Chat", href: "#" },
  { icon: User, label: "Profile", href: "#" },
];

const onlineMembers = [
  { name: "xKaiju", game: "Valorant", rank: "Diamond 2", avatar: "🎯", status: "In Match" },
  { name: "SakuraGG", game: "LoL", rank: "Platinum 1", avatar: "⚔️", status: "Online" },
  { name: "RifqiID", game: "MLBB", rank: "Mythic", avatar: "📱", status: "LFG" },
  { name: "JinWoo", game: "Valorant", rank: "Immortal 1", avatar: "🎮", status: "In Match" },
  { name: "AceHunter", game: "Apex", rank: "Master", avatar: "🦅", status: "Online" },
  { name: "MinatoJP", game: "Valorant", rank: "Ascendant 3", avatar: "🎯", status: "In Lobby" },
];

const activeTournaments = [
  {
    name: "APAC Valorant Cup",
    game: "Valorant",
    prize: "$5,000",
    teams: "24/32",
    timeLeft: "2h 15m",
    status: "Registration Open",
    color: "#ef4444",
  },
  {
    name: "MLBB Masters League",
    game: "Mobile Legends",
    prize: "$10,000",
    teams: "16/16",
    timeLeft: "Starting Soon",
    status: "Full",
    color: "#3b82f6",
  },
  {
    name: "LoL Clash Night",
    game: "League of Legends",
    prize: "$2,500",
    teams: "8/16",
    timeLeft: "5h 30m",
    status: "Registration Open",
    color: "#06b6d4",
  },
];

const recentMatches = [
  { game: "Valorant", result: "WIN", score: "13-7", kda: "24/8/6", map: "Ascent", agent: "Jett" },
  { game: "Valorant", result: "LOSS", score: "11-13", kda: "18/16/4", map: "Haven", agent: "Omen" },
  { game: "Valorant", result: "WIN", score: "13-11", kda: "22/14/3", map: "Bind", agent: "Jett" },
  { game: "LoL", result: "WIN", score: "FF@20", kda: "8/1/12", map: "Summoner's Rift", agent: "Zed" },
];

const lfgQuickPosts = [
  { game: "Valorant", rank: "Diamond+", need: "2/5", voice: true, host: "xKaiju", mode: "Ranked" },
  { game: "MLBB", rank: "Mythic", need: "1/5", voice: true, host: "RifqiID", mode: "Ranked" },
  { game: "Apex", rank: "Master", need: "1/3", voice: false, host: "AceHunter", mode: "Ranked" },
];

const activityFeed = [
  { user: "SakuraGG", action: "reached Platinum 1 in LoL", time: "2m ago", icon: TrendingUp },
  { user: "xKaiju", action: "started a Valorant ranked session", time: "5m ago", icon: Flame },
  { user: "RifqiID", action: "created an LFG post for MLBB", time: "12m ago", icon: Search },
  { user: "JinWoo", action: "won 5 games in a row", time: "18m ago", icon: Target },
  { user: "AceHunter", action: "joined tournament APAC Apex Open", time: "25m ago", icon: Trophy },
];

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-surface border-r border-border-subtle h-screen sticky top-0">
        {/* Logo */}
        <div className="p-4 border-b border-border-subtle">
          <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="w-7 h-7 text-squad-500" />
            <span className="text-lg font-bold gradient-text">SquadUp</span>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-3 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                link.active
                  ? "bg-squad-500/10 text-squad-400 border border-squad-500/20"
                  : "text-text-secondary hover:text-squad-400 hover:bg-surface-lighter"
              }`}
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </Link>
          ))}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-border-subtle">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-squad-500 to-blue-500 flex items-center justify-center text-sm font-bold text-white">
              S
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-text-primary truncate">
                ShadowStrike
              </p>
              <p className="text-xs text-text-muted">Diamond 2 — Valorant</p>
            </div>
            <button className="text-text-muted hover:text-squad-400 transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60"
          onClick={() => setSidebarOpen(false)}
        >
          <motion.aside
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            className="w-64 h-full bg-surface border-r border-border-subtle"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border-subtle flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <Gamepad2 className="w-7 h-7 text-squad-500" />
                <span className="text-lg font-bold gradient-text">SquadUp</span>
              </Link>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>
            <nav className="p-3 space-y-1">
              {sidebarLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    link.active
                      ? "bg-squad-500/10 text-squad-400 border border-squad-500/20"
                      : "text-text-secondary hover:text-squad-400 hover:bg-surface-lighter"
                  }`}
                >
                  <link.icon className="w-5 h-5" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 glass border-b border-border-subtle">
          <div className="flex items-center justify-between px-4 lg:px-6 h-14">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden text-text-secondary hover:text-squad-400"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-lg font-bold text-text-primary">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 text-text-secondary hover:text-squad-400 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent-red rounded-full" />
              </button>
              <Button variant="neon" size="sm">
                <Zap className="w-3.5 h-3.5" />
                Quick Match
              </Button>
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="p-4 lg:p-6 space-y-6 max-w-7xl mx-auto">
          {/* Welcome + Rank Card Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Welcome / Rank Card */}
            <Card variant="glow" className="lg:col-span-2 p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black text-text-primary mb-1">
                    Welcome back, <span className="gradient-text">ShadowStrike</span>
                  </h2>
                  <p className="text-text-secondary">
                    Your squad is waiting. 3 members online now.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href="/lfg">
                    <Button variant="neon" size="sm">
                      <Search className="w-4 h-4" />
                      Find Match
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Rank Progress */}
              <div className="mt-6 p-4 rounded-xl bg-surface-lighter border border-border-subtle">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-squad-500 to-blue-500 flex items-center justify-center text-lg">
                      💎
                    </div>
                    <div>
                      <p className="font-bold text-text-primary">Diamond 2</p>
                      <p className="text-xs text-text-muted">Valorant — Act 7</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-squad-400">68 RR</p>
                    <p className="text-xs text-text-muted">32 RR to D3</p>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-surface">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-squad-500 to-blue-500 transition-all duration-1000"
                    style={{ width: "68%" }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-text-muted">Diamond 2</span>
                  <span className="text-xs text-text-muted">Diamond 3</span>
                </div>
              </div>
            </Card>

            {/* Online Now */}
            <Card variant="glow" className="p-6">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
                Online Now
              </h3>
              <div className="space-y-3">
                {onlineMembers.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-lighter transition-colors cursor-pointer"
                  >
                    <div className="relative">
                      <div className="w-8 h-8 rounded-lg bg-surface-lighter border border-border-subtle flex items-center justify-center text-sm">
                        {member.avatar}
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-success rounded-full border-2 border-surface" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {member.name}
                      </p>
                      <p className="text-xs text-text-muted truncate">
                        {member.game} — {member.rank}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        member.status === "In Match"
                          ? "bg-accent-red/10 text-accent-red"
                          : member.status === "LFG"
                          ? "bg-squad-500/10 text-squad-400"
                          : "bg-success/10 text-success"
                      }`}
                    >
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Tournaments + LFG Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Active Tournaments */}
            <Card variant="glow" className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Active Tournaments
                </h3>
                <Link
                  href="/tournaments"
                  className="text-xs text-squad-400 hover:text-squad-300 flex items-center gap-1"
                >
                  View All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {activeTournaments.map((t) => (
                  <div
                    key={t.name}
                    className="p-3 rounded-xl bg-surface-lighter border border-border-subtle hover:border-squad-500/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: t.color }}
                        />
                        <span className="font-semibold text-sm text-text-primary">
                          {t.name}
                        </span>
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          t.status === "Full"
                            ? "bg-text-muted/10 text-text-muted"
                            : "bg-success/10 text-success"
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <Trophy className="w-3 h-3" />
                        {t.prize}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {t.teams} teams
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {t.timeLeft}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick LFG */}
            <Card variant="glow" className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Quick LFG
                </h3>
                <Link
                  href="/lfg"
                  className="text-xs text-squad-400 hover:text-squad-300 flex items-center gap-1"
                >
                  Browse All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {lfgQuickPosts.map((post) => (
                  <div
                    key={`${post.game}-${post.host}`}
                    className="p-3 rounded-xl bg-surface-lighter border border-border-subtle hover:border-squad-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-text-primary">
                          {post.game}
                        </span>
                        <span className="text-xs text-text-muted">
                          {post.mode}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-squad-400">
                        {post.need} needed
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-text-muted">
                        <span>Host: {post.host}</span>
                        <span>|</span>
                        <span>{post.rank}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {post.voice && (
                          <Mic className="w-3 h-3 text-success" />
                        )}
                        <Button variant="neon" size="sm" className="h-7 text-xs px-3">
                          Join
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Match Results + Activity Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Matches */}
            <Card variant="glow" className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                  Recent Matches
                </h3>
                <Link
                  href="/stats"
                  className="text-xs text-squad-400 hover:text-squad-300 flex items-center gap-1"
                >
                  Full Stats <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border-subtle">
                      <th className="text-left py-2 text-text-muted font-medium text-xs">
                        Game
                      </th>
                      <th className="text-left py-2 text-text-muted font-medium text-xs">
                        Result
                      </th>
                      <th className="text-left py-2 text-text-muted font-medium text-xs">
                        Score
                      </th>
                      <th className="text-left py-2 text-text-muted font-medium text-xs">
                        KDA
                      </th>
                      <th className="text-left py-2 text-text-muted font-medium text-xs hidden sm:table-cell">
                        Map
                      </th>
                      <th className="text-left py-2 text-text-muted font-medium text-xs hidden sm:table-cell">
                        Agent
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentMatches.map((match, i) => (
                      <tr
                        key={i}
                        className="border-b border-border-subtle/50 hover:bg-surface-lighter/50 transition-colors"
                      >
                        <td className="py-3 font-medium text-text-primary">
                          {match.game}
                        </td>
                        <td className="py-3">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded ${
                              match.result === "WIN"
                                ? "bg-success/10 text-success"
                                : "bg-accent-red/10 text-accent-red"
                            }`}
                          >
                            {match.result}
                          </span>
                        </td>
                        <td className="py-3 text-text-secondary">
                          {match.score}
                        </td>
                        <td className="py-3 text-text-secondary font-mono">
                          {match.kda}
                        </td>
                        <td className="py-3 text-text-muted hidden sm:table-cell">
                          {match.map}
                        </td>
                        <td className="py-3 text-text-muted hidden sm:table-cell">
                          {match.agent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Activity Feed */}
            <Card variant="glow" className="p-6">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
                Activity Feed
              </h3>
              <div className="space-y-4">
                {activityFeed.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-lighter border border-border-subtle flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-squad-400" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">
                        <span className="font-semibold text-text-primary">
                          {item.user}
                        </span>{" "}
                        {item.action}
                      </p>
                      <p className="text-xs text-text-muted">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
