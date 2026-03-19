"use client";

import { Calendar, Code, FileText, User, Clock, Brain, Activity, Cog, Factory, Rocket } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const timelineData = [
  {
    id: 1,
    title: "Genesis",
    date: "Jan 2024",
    content: "First bipedal steps and basic balance control achieved.",
    category: "Hardware",
    icon: Activity,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Cognition",
    date: "Aug 2024",
    content: "Integration of on-device vision-language models.",
    category: "Software",
    icon: Brain,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 90,
  },
  {
    id: 3,
    title: "Dexterity",
    date: "Mar 2025",
    content: "Successful completion of complex fine-motor tasks.",
    category: "Hardware",
    icon: Cog,
    relatedIds: [2, 4],
    status: "in-progress" as const,
    energy: 60,
  },
  {
    id: 4,
    title: "Factory Beta",
    date: "Nov 2025",
    content: "Deployment in 5 partner manufacturing facilities.",
    category: "Deployment",
    icon: Factory,
    relatedIds: [3, 5],
    status: "pending" as const,
    energy: 30,
  },
  {
    id: 5,
    title: "General Release",
    date: "Sep 2026",
    content: "Mass production and availability for enterprise customers.",
    category: "Release",
    icon: Rocket,
    relatedIds: [4],
    status: "pending" as const,
    energy: 10,
  },
];

export function RadialOrbitalTimelineDemo() {
  return (
    <>
      <RadialOrbitalTimeline timelineData={timelineData} />
    </>
  );
}
