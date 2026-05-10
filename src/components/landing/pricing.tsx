"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Crown, Zap, Shield, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with the basics",
    icon: Shield,
    color: "text-text-secondary",
    borderColor: "border-border-subtle",
    glowColor: "",
    features: [
      "Basic LFG & Squad Finder",
      "Player Profile",
      "Join 1 Squad",
      "View Basic Stats",
      "Community Access",
      "Browse Tournaments",
    ],
    cta: "Get Started",
    variant: "outline" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "$8",
    period: "/month",
    description: "For serious gamers",
    icon: Zap,
    color: "text-squad-400",
    borderColor: "border-squad-500/30",
    glowColor: "hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]",
    features: [
      "Unlimited Squads",
      "Advanced Player Stats",
      "Tournament Entry",
      "Pro Badges & Flair",
      "Voice Chat Priority",
      "Match History Analytics",
      "Custom Emotes",
      "LFG Priority Queue",
    ],
    cta: "Go Pro",
    variant: "neon" as const,
    popular: true,
  },
  {
    name: "Legend",
    price: "$18",
    period: "/month",
    description: "For content creators & pros",
    icon: Crown,
    color: "text-yellow-400",
    borderColor: "border-yellow-500/30",
    glowColor: "hover:shadow-[0_0_30px_rgba(234,179,8,0.2)]",
    features: [
      "Everything in Pro",
      "1-on-1 Coaching Sessions",
      "Priority Matchmaking",
      "Create Custom Tournaments",
      "Streamer Tools & Overlay",
      "Audience Building Tools",
      "Monetization Options",
      "Verified Legend Badge",
      "Dedicated Support",
    ],
    cta: "Become Legend",
    variant: "default" as const,
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.05)_0%,transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-squad-500/10 text-squad-400 border border-squad-500/20 mb-4">
            PRICING
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-text-primary mb-4">
            Level Up Your{" "}
            <span className="gradient-text">Game</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Free to play. Pay to dominate. Cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                variant="default"
                className={`relative p-6 lg:p-8 h-full flex flex-col ${plan.borderColor} ${plan.glowColor} transition-all duration-300 ${
                  plan.popular ? "ring-1 ring-squad-500/40" : ""
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-squad-500 to-blue-500 text-white shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <plan.icon className={`w-5 h-5 ${plan.color}`} />
                    <span className={`text-lg font-bold ${plan.color}`}>
                      {plan.name}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-black text-text-primary">
                      {plan.price}
                    </span>
                    <span className="text-text-muted text-sm">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm">
                    {plan.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${plan.color}`}
                      />
                      <span className="text-sm text-text-secondary">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={plan.variant}
                  className="w-full"
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Streamer/Creator Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <Card
            variant="glow"
            className="p-8 lg:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.06)_0%,transparent_70%)]" />
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20 mb-4">
                FOR CREATORS
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-text-primary mb-4">
                Built for{" "}
                <span className="gradient-text-red">Content Creators</span>
              </h3>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8">
                Grow your audience, run community tournaments, and monetize your
                gaming content. SquadUp gives creators the tools to build their
                brand.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  {
                    title: "Audience Building",
                    desc: "Connect with fans, grow followers, and build a community around your content.",
                  },
                  {
                    title: "Custom Tournaments",
                    desc: "Host branded tournaments with custom rules, prizes, and viewer experiences.",
                  },
                  {
                    title: "Monetization",
                    desc: "Tips, subs, and coaching revenue streams built right into the platform.",
                  },
                ].map((item) => (
                  <div key={item.title} className="text-center">
                    <h4 className="font-bold text-text-primary mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
