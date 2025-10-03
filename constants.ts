
import { Project } from './types';
import { Category } from './types';

export const PROFILE = {
  name: "Aya — 2D Animator & Moho Rigger",
  tagline:
    "I bring characters to life with expressive motion, clean rigs, and elegant timing.",
  location: "Cairo, Egypt",
  email: "hello@example.com",
  socials: {
    behance: "https://behance.net/yourprofile",
    instagram: "https://instagram.com/yourprofile",
    linkedin: "https://linkedin.com/in/yourprofile",
    youtube: "https://youtube.com/@yourchannel",
    reel: "https://player.vimeo.com/video/816767357?h=5e9e047f20", // using a placeholder reel
    cv: "/cv.pdf", // assuming cv.pdf is in the public folder
  },
} as const;

export const SKILLS = [
  "Moho Pro Rigging",
  "Character Animation",
  "After Effects",
  "Motion Graphics",
  "Storyboarding",
  "Lip Sync",
  "Timing & Spacing",
  "Illustration",
  "Compositing",
] as const;

export const CATEGORIES = ["All", "Character", "Motion Graphics", "Explainer", "Loops"] as const;


export const PROJECTS: Project[] = [
  {
    title: "Boba — Moho Rig + Walk Cycle",
    cover: "https://picsum.photos/seed/boba/800/600",
    category: "Character",
    tools: ["Moho", "Rigging", "Animation"],
    url: "https://behance.net/",
  },
  {
    title: "Geometric Motion Study",
    cover: "https://picsum.photos/seed/geometric/800/600",
    category: "Loops",
    tools: ["After Effects", "Easing", "Design"],
    url: "https://behance.net/",
  },
  {
    title: "Educational Explainer: Energy 101",
    cover: "https://picsum.photos/seed/explainer/800/600",
    category: "Explainer",
    tools: ["AE", "Illustrator", "Compositing"],
    url: "https://behance.net/",
  },
  {
    title: "Micro-interaction Icon Loops",
    cover: "https://picsum.photos/seed/micro/800/600",
    category: "Motion Graphics",
    tools: ["AE", "Expressions"],
    url: "https://behance.net/",
  },
  {
    title: "Character Emotions Pack",
    cover: "https://picsum.photos/seed/emotions/800/600",
    category: "Character",
    tools: ["Moho", "Smart Bones", "Mouth/Hand Swatches"],
    url: "https://behance.net/",
  },
  {
    title: "Brand Animation Bumpers",
    cover: "https://picsum.photos/seed/brand/800/600",
    category: "Motion Graphics",
    tools: ["AE", "Typography", "Grid"],
    url: "https://behance.net/",
  },
];
