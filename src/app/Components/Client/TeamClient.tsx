"use client";
import { motion } from "motion/react";
import TeamMemberCard, {
  TeamMember,
} from "@/app/Components/Client/TeamMenberCard";

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Alex Rivera",
    role: "Lead Product Designer",
    bio: "Crafting intuitive digital experiences with a focus on minimalist aesthetics and user-centric systems.",
    image: "https://picsum.photos/seed/alex/400/400",
    socials: {
      twitter: "#",
      linkedin: "#",
      github: "#",
      email: "alex@example.com",
    },
  },
  {
    id: "2",
    name: "Sarah Chen",
    role: "Senior Frontend Engineer",
    bio: "Specializing in high-performance React applications and fluid motion design for the modern web.",
    image: "https://picsum.photos/seed/sarah/400/400",
    socials: {
      twitter: "#",
      linkedin: "#",
      github: "#",
      email: "sarah@example.com",
    },
  },
  {
    id: "3",
    name: "Marcus Thorne",
    role: "Backend Architect",
    bio: "Building robust, scalable infrastructure and distributed systems that power seamless user interactions.",
    image: "https://picsum.photos/seed/marcus/400/400",
    socials: {
      twitter: "#",
      linkedin: "#",
      github: "#",
      email: "marcus@example.com",
    },
  },
  {
    id: "4",
    name: "Elena Vance",
    role: "Creative Director",
    bio: "Bridging the gap between conceptual art and functional design to create memorable brand identities.",
    image: "https://picsum.photos/seed/elena/400/400",
    socials: {
      twitter: "#",
      linkedin: "#",
      email: "elena@example.com",
    },
  },
  {
    id: "5",
    name: "David Kim",
    role: "Operations Manager",
    bio: "Optimizing workflows and fostering a culture of collaboration to ensure project success and team growth.",
    image: "https://picsum.photos/seed/david/400/400",
    socials: {
      linkedin: "#",
      email: "david@example.com",
    },
  },
  {
    id: "6",
    name: "Maya Patel",
    role: "UX Researcher",
    bio: "Uncovering deep user insights through qualitative research to inform data-driven design decisions.",
    image: "https://picsum.photos/seed/maya/400/400",
    socials: {
      twitter: "#",
      linkedin: "#",
      email: "maya@example.com",
    },
  },
];
export default function TeamClient() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-zinc-400 font-semibold tracking-[0.2em] uppercase text-xs mb-4 block">
              Our Visionaries
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">
              <span className="text-[#c9a84c]">Meet the Team</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg leading-relaxed text-zinc-400">
              A diverse group of designers, engineers, and creators working
              together to build the next generation of digital products.
            </p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
