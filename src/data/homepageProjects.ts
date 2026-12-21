import { Project } from '../types';

export const homepageProjects: Project[] = [
  {
    id: 1,
    title: "Pokéview",
    description: "Built a community data platform for Pokémon trainers with collection analytics, trainer profiles, and searchable in-game data.",
    tags: ["PHP", "AWS", "MySQL", "JavaScript"],
    image: "/images/pv-01.gif",
    link: "https://github.com/ajenaration/pokeview"
  },
  {
    id: 2,
    title: "Mobile/Web Inventory Upgrade @ Rogers/Fido",
    description: "Contributed to a Rogers/Fido inventory upgrade focused on dependable tracking, reconciliation, and order processing across web and mobile workflows.",
    tags: ["React", "Node.js", "Supply Chain", "Full Stack", "Enterprise Systems"],
    image: "/images/r-01.gif",
    link: ""
  },
  {
    id: 3,
    title: "Processing @ Brain",
    description: "Created generative visuals that combine Processing, sound reactivity, and interactive motion for immersive art and music experiences.",
    tags: ["Processing", "Generative Art", "Creative Coding", "Sound Reactivity"],
    image: "/images/fl-01.gif",
    link: "https://github.com/ajenaration/visuals"
  }
];
