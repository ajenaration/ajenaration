import { Project } from '../types';

export const homepageProjects: Project[] = [
  {
    id: 1,
    title: "Atom — Generative Particle Study",
    description: "A creative-coding experiment built while learning Claude: procedural Three.js particles morph through six forms, with Claude generating short reflections on the visuals.",
    tags: ["Three.js", "React", "TypeScript", "Claude API", "Generative Art"],
    image: "/images/atom-particles.svg",
    link: "",
    demoUrl: "/atom"
  },
  {
    id: 2,
    title: "Pokéview",
    description: "Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",
    tags: ["PHP", "AWS", "MySQL", "JavaScript"],
    image: "/images/pv-01.gif",
    link: "https://github.com/ajenaration/pokeview"
  },
  {
    id: 3,
    title: "Mobile/Web Inventory Upgrade @ Rogers/Fido",
    description: "Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",
    tags: ["React", "Node.js", "Supply Chain", "Full Stack", "Enterprise Systems"],
    image: "/images/r-01.gif",
    link: ""
  }
];
