"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Clock,
  Users,
  DollarSign,
  Filter,
  Plus,
  ChevronRight,
  Gamepad2,
  MapPin,
  Star,
  Zap,
  Crown,
  TrendingUp,
  Flame,
} from "lucide-react";

const featuredTournament = {
  name: "SquadUp APAC Valorant Championship",
  game: "Valorant",
  prize: "$25,000",
  teams: "48/64",
  date: "May 15-18, 2026",
  status: "Registration Open",
  region: "APAC",
  description:
    "The biggest Valorant tournament in APAC. Top teams from Japan, Korea, Philippines, and SEA compete for the championship title and massive prize pool.",
  color: "#ef4444",
};

const tournaments = [
  {
    id: 1,
    name: "APAC Valorant Cup",
    game: "Valorant",
    prize: "$5,000",
    entryFee: "Free",
    teams: "24/32",
    date: "May 20, 2026",
    status: "open",
    region: "APAC",
    format: "Single Elim",
    color: "#ef4444",
  },
  {
    id: 2,
    name: "MLBB Masters League S4",
    game: "Mobile Legends",
    prize: "$10,000",
    entryFee: "Free",
    teams: "16/16",
    date: "May 12, 2026",
    status: "full",
    region: "SEA",
    format: "Swiss",
    color: "#3b82f6",
  },
  {
    id: 3,
    name: "LoL Clash Night",
    game: "League of Legends",
    prize: "$2,500",
    entryFee: "Free",
    teams: "8/16",
    date: "May 22, 2026",
    status: "open",
    region: "Korea",
    format: "Double Elim",
    color: "#06b6d4",
  },
  {
    id: 4,
    name: "Apex Legends Predator Series",
    game: "Apex Legends",
    prize: "$3,000",
    entryFee: "$5",
    teams: "12/20",
    date: "May 25, 2026",
    status: "open",
    region: "OCE",
    format: "Round Robin",
    color: "#ef4444",
  },
  {
    id: 5,
    name: "PUBG Mobile Vietnam Open",
    game: "PUBG Mobile",
    prize: "$7,500",
    entryFee: "Free",
    teams: "20/25",
    date: "May 28, 2026",
    status: "open",
    region: "Vietnam",
    format: "Points System",
    color: "#f59e0b",
  },
  {
    id: 6,
    name: "Genshin Impact Abyss Sprint",
    game: "Genshin Impact",
    prize: "$1,000",
    entryFee: "Free",
    teams: "50/100",
    date: "May 30, 2026",
    status: "open",
    region: "APAC",
    format: "Speedrun",
    color: "#a855f7",
  },
  {
    id: 7,
    name: "Valorant Academy Scrim",
    game: "Valorant",
    prize: "$500",
    entryFee: "Free",
    teams: "6/8",
    date: "June 1, 2026",
    status: "open",
    region: "Japan",
    format: "Bo3",
    color: "#ef4444",
  },
  {
    id: 8,
    name: "MLBB Philippines Cup",
    game: "Mobile Legends",
    prize: "$4,000",
    entryFee: "Free",
    teams: "16/16",
    date: "May 10, 2026",
    status: "live",
    region: "Philippines",
    format: "Double Elim",
    color: "#3b82f6",
  },
];

const gameFilters = [
  "All",
  "Valorant",
  "Mobile Legends",
  "League of Legends",
  "Apex Legends",
  "PUBG Mobile",
  "Genshin Impact",
];

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const diff = target - now;

      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-3">
      {[
        { value: timeLeft.days, label: "Days" },
        { value: timeLeft.hours, label: "Hrs" },
        { value: timeLeft.mins, label: "Mins" },
        { value: timeLeft.secs, label: "Secs" },
      ].map((item, i) => (
        <div key={item.label} className="text-center">
          <div className="w-14 h-14 rounded-lg bg-surface border border-squad-500/20 flex items-center justify-center animate-countdown-pulse">
            <span className="text-xl font-black text-squad-400">
              {String(item.value).padStart(2, "0")}
            </span>
          </div>
          <span className="text-xs text-text-muted mt-1 block">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function TournamentsPage() {
  const [selectedGame, setSelectedGame] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"all" | "open" | "live" | "full">("all");

  const filtered = tournaments.filter((t) => {
    if (selectedGame !== "All" && t.game !== selectedGame) return false;
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-yellow-400" />
              <h1 className="text-lg font-bold text-text-primary">
                Tournament Hub
              </h1>
            </div>
            <Button variant="neon" size="sm">
              <Plus className="w-4 h-4" />
              Create Tournament
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Featured Tournament */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card
            variant="glow"
            className="p-6 lg:p-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(239,68,68,0.08)_0%,transparent_60%)]" />
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">
                      Featured Tournament
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-black text-text-primary mb-3">
                    {featuredTournament.name}
                  </h2>
                  <p className="text-text-secondary mb-6 max-w-xl">
                    {featuredTournament.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="flex items-center gap-1.5 text-sm">
                      <DollarSign className="w-4 h-4 text-yellow-400" />
                      <span className="font-bold text-yellow-400">
                        {featuredTournament.prize}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                      <Users className="w-4 h-4" />
                      <span>{featuredTournament.teams} teams</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                      <MapPin className="w-4 h-4" />
                      <span>{featuredTournament.region}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                      <Clock className="w-4 h-4" />
                      <span>{featuredTournament.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button variant="neon">
                      <Zap className="w-4 h-4" />
                      Register Now
                    </Button>
                    <Button variant="ghost">
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <p className="text-xs text-text-muted mb-3 uppercase tracking-wider">
                    Starts In
                  </p>
                  <CountdownTimer targetDate="2026-05-15T18:00:00Z" />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Game Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
            {gameFilters.map((game) => (
              <button
                key={game}
                onClick={() => setSelectedGame(game)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  selectedGame === game
                    ? "bg-squad-500/10 text-squad-400 border border-squad-500/20"
                    : "text-text-muted hover:text-text-primary hover:bg-surface-lighter"
                }`}
              >
                {game}
              </button>
            ))}
          </div>

          {/* Status Filters */}
          <div className="flex items-center gap-1">
            {(["all", "open", "live", "full"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  statusFilter === status
                    ? "bg-squad-500/10 text-squad-400 border border-squad-500/20"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Tournament Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((tournament, i) => (
            <motion.div
              key={tournament.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card variant="glow" className="p-5 h-full flex flex-col">
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        background:
                          tournament.status === "live"
                            ? "#ef4444"
                            : tournament.status === "open"
                            ? "#22c55e"
                            : "#64748b",
                      }}
                    />
                    <span
                      className={`text-xs font-semibold uppercase ${
                        tournament.status === "live"
                          ? "text-accent-red"
                          : tournament.status === "open"
                          ? "text-success"
                          : "text-text-muted"
                      }`}
                    >
                      {tournament.status === "live"
                        ? "LIVE"
                        : tournament.status === "open"
                        ? "Open"
                        : "Full"}
                    </span>
                  </div>
                  {tournament.status === "live" && (
                    <Flame className="w-4 h-4 text-accent-red animate-pulse" />
                  )}
                </div>

                {/* Name */}
                <h3 className="font-bold text-text-primary mb-1">
                  {tournament.name}
                </h3>

                {/* Game + Region */}
                <div className="flex items-center gap-2 text-xs text-text-muted mb-3">
                  <Gamepad2 className="w-3 h-3" />
                  <span>{tournament.game}</span>
                  <span>|</span>
                  <MapPin className="w-3 h-3" />
                  <span>{tournament.region}</span>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-surface-lighter border border-border-subtle">
                    <p className="text-xs text-text-muted">Prize Pool</p>
                    <p className="text-sm font-bold text-yellow-400">
                      {tournament.prize}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-surface-lighter border border-border-subtle">
                    <p className="text-xs text-text-muted">Entry</p>
                    <p className="text-sm font-bold text-text-primary">
                      {tournament.entryFee}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-surface-lighter border border-border-subtle">
                    <p className="text-xs text-text-muted">Teams</p>
                    <p className="text-sm font-bold text-text-primary">
                      {tournament.teams}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-surface-lighter border border-border-subtle">
                    <p className="text-xs text-text-muted">Format</p>
                    <p className="text-sm font-bold text-text-primary">
                      {tournament.format}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <div className="flex items-center gap-1.5 text-xs text-text-muted mb-4">
                  <Clock className="w-3 h-3" />
                  <span>{tournament.date}</span>
                </div>

                {/* Actions */}
                <div className="mt-auto">
                  {tournament.status === "open" ? (
                    <Button variant="neon" className="w-full" size="sm">
                      Register
                    </Button>
                  ) : tournament.status === "live" ? (
                    <Button variant="destructive" className="w-full" size="sm">
                      <Flame className="w-3.5 h-3.5" />
                      Watch Live
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      className="w-full"
                      size="sm"
                      disabled
                    >
                      Registration Closed
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bracket Visualization Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card variant="glow" className="p-8 text-center">
            <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-text-primary mb-2">
              Tournament Brackets
            </h3>
            <p className="text-text-secondary text-sm mb-4 max-w-md mx-auto">
              Live bracket visualization coming soon. Track your team&apos;s
              progress through the tournament in real-time.
            </p>
            <div className="flex items-center justify-center gap-8 py-8">
              {/* Bracket placeholder */}
              {["QF", "SF", "Final"].map((round, ri) => (
                <div key={round} className="flex flex-col items-center gap-3">
                  <span className="text-xs font-semibold text-text-muted uppercase">
                    {round}
                  </span>
                  {Array.from({
                    length: ri === 0 ? 4 : ri === 1 ? 2 : 1,
                  }).map((_, mi) => (
                    <div
                      key={mi}
                      className="w-20 h-8 rounded border border-border-subtle bg-surface-lighter flex items-center justify-center"
                    >
                      <Users className="w-3 h-3 text-text-muted" />
                    </div>
                  ))}
                </div>
              ))}
              <div className="flex flex-col items-center gap-3">
                <span className="text-xs font-semibold text-yellow-400 uppercase">
                  Winner
                </span>
                <div className="w-20 h-8 rounded border border-yellow-500/30 bg-yellow-500/5 flex items-center justify-center">
                  <Crown className="w-3 h-3 text-yellow-400" />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
