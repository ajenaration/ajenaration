import { Project } from '../types';

export const homepageProjects: Project[] = [
  {
    id: 1,
    title: "Neural Interface Dashboard",
    description: "A real-time data visualization tool for BCI devices using React and Three.js. Optimized for high-frequency data streams.",
    tags: ["React", "Three.js", "WebSockets"],
    image: "https://csspicker.dev/api/image/?q=cyberpunk+interface&image_type=photo",
    link: "#"
  },
  {
    id: 4,
    title: "FlixList",
    description: "A robust media tracking platform built at MLH hackathon with Python, Flask, Docker, and monitoring with Prometheus & Grafana.",
    tags: ["Python", "Flask", "Docker", "AWS", "PostgreSQL"],
    image: "https://csspicker.dev/api/image/?q=streaming+movies+netflix&image_type=photo",
    link: "https://github.com/ajenaration/flixlist"
  },
  {
    id: 11,
    title: "WarZone",
    description: "A mathematical model that analyzes the likelihood of conflict between countries using Python and Jupyter.",
    tags: ["Python", "Jupyter Notebooks", "Data Science"],
    image: "https://csspicker.dev/api/image/?q=data+visualization+analytics&image_type=photo",
    link: "https://github.com/ajenaration/warzone"
  }
];
