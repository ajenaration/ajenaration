import { ReactNode } from 'react';

export type ViewType = 'home' | 'about' | 'sponsorship' | 'work' | 'dexd';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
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