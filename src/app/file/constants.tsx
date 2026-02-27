
import React from 'react';
import { Film, Music, Megaphone, Camera, Scissors, BarChart3, Star, Target, Eye, Trophy, Users, Clock, Infinity } from 'lucide-react';
import { PortfolioItem, ServiceItem, Testimonial } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: '1', title: "Echoes of Time", category: "film", icon: "Film" },
  { id: '2', title: "Neon Nights", category: "music", icon: "Music" },
  { id: '3', title: "Lumina Brand Campaign", category: "ads", icon: "Megaphone" },
  { id: '4', title: "Desert Dreams", category: "photo", icon: "Camera" },
  { id: '5', title: "The Last Rain", category: "film", icon: "Film" },
  { id: '6', title: "Rhythm & Soul", category: "music", icon: "Music" },
  { id: '7', title: "TechLaunch 2024", category: "ads", icon: "Megaphone" },
  { id: '8', title: "Urban Stories", category: "photo", icon: "Camera" },
  { id: '9', title: "Homecoming", category: "film", icon: "Film" },
  { id: '10', title: "Gold Rush Vibes", category: "music", icon: "Music" },
  { id: '11', title: "Flavour Festival", category: "ads", icon: "Megaphone" },
  { id: '12', title: "Mountain Light", category: "photo", icon: "Camera" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Film Production",
    description: "From concept to final cut, we manage every aspect with meticulous attention to detail and artistic vision.",
    icon: <Film className="w-6 h-6 text-[#c9a84c]" />,
    tags: ["Script Development", "Location Scouting", "Production Management", "Direction", "Post-Production"]
  },
  {
    title: "Music Video Production",
    description: "We translate your music into stunning visual narratives that resonate with audiences and amplify your identity.",
    icon: <Music className="w-6 h-6 text-[#c9a84c]" />,
    tags: ["Concept Design", "Set Design", "Cinematography", "Choreography", "Color Grading"]
  },
  {
    title: "Commercial Ads",
    description: "Compelling commercials that drive brand awareness, connect emotionally, and deliver results.",
    icon: <Megaphone className="w-6 h-6 text-[#c9a84c]" />,
    tags: ["Brand Strategy", "TV Commercials", "Digital Ads", "Product Videos", "Corporate Films"]
  },
  {
    title: "Photography & Videography",
    description: "Professional services capturing moments with cinematic flair and technical precision for all occasions.",
    icon: <Camera className="w-6 h-6 text-[#c9a84c]" />,
    tags: ["Event Photography", "Product Shoots", "Fashion Photography", "Corporate Videos", "Aerial Videography"]
  },
  {
    title: "Post-Production & Editing",
    description: "Expert editing, color grading, VFX, and sound design to give your footage a polished, cinematic finish.",
    icon: <Scissors className="w-6 h-6 text-[#c9a84c]" />,
    tags: ["Video Editing", "Color Grading", "VFX & Motion Graphics", "Sound Design", "Audio Mixing"]
  },
  {
    title: "Digital Marketing",
    description: "Strategic digital campaigns designed to maximize reach, engagement, and brand impact across all platforms.",
    icon: <BarChart3 className="w-6 h-6 text-[#c9a84c]" />,
    tags: ["Social Media Strategy", "Content Marketing", "Platform Distribution", "Analytics", "Influencer Campaigns"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Arjun Reddy",
    role: "CEO, Horizon Brands",
    text: "Swapna Chitra transformed our brand vision into a stunning commercial that exceeded every expectation. Their attention to detail and creative passion is unmatched.",
    initials: "AR"
  },
  {
    name: "Priya Krishnan",
    role: "Independent Artist",
    text: "The music video they produced for us went viral — professionally executed with brilliant storytelling. Swapna Chitra is truly world-class in what they do.",
    initials: "PK"
  },
  {
    name: "Vikram Mehta",
    role: "Independent Filmmaker",
    text: "From pre-production to final delivery, the entire process was smooth and inspiring. Our film festival submission was praised for its production quality.",
    initials: "VM"
  }
];

export const WHY_US = [
  { title: "Award-Winning", icon: <Trophy />, desc: "Multiple awards for cinematic excellence." },
  { title: "Expert Team", icon: <Users />, desc: "30+ professionals with decades of experience." },
  { title: "On-Time", icon: <Clock />, desc: "We respect deadlines and your time." },
  { title: "End-to-End", icon: <Infinity />, desc: "From ideation to final distribution." }
];
