import { ReactNode } from 'react';

export type ViewType = 'home' | 'about' | 'sponsorship' | 'work' | 'resources' | 'atom';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
  demoUrl?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  platform: 'Medium' | 'Dev.to';
  url: string;
}

export interface ContentStat {
  platform: string;
  icon: ReactNode;
  url: string;
  views: string;
  title: string;
  image: string;
}