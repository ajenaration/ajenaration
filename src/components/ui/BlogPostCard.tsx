import React from 'react';
import { ChevronRight } from 'lucide-react';
import { BlogPost } from '../../types';

interface BlogPostCardProps {
  post: BlogPost;
  onClick?: () => void;
  variant?: 'default' | 'editorial';
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post, onClick, variant = 'default' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`blog-card group ${variant === 'editorial' ? 'blog-card--editorial' : 'block w-full text-left p-6 bg-[#1a1a1a] border border-white/10 rounded-2xl hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer'}`}
  >
    <div className={variant === 'editorial' ? 'blog-card__meta' : 'flex justify-between items-start mb-4'}>
      <span className={variant === 'editorial' ? 'blog-card__platform' : 'text-xs font-bold text-cyan-400 uppercase tracking-wider'}>{post.platform}</span>
      <span className={variant === 'editorial' ? 'blog-card__date' : 'text-xs text-gray-500'}>{post.date} • {post.readTime}</span>
    </div>
    <h3 className={variant === 'editorial' ? 'blog-card__title' : 'text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors'}>{post.title}</h3>
    <p className={variant === 'editorial' ? 'blog-card__excerpt' : 'text-gray-400 text-sm mb-4'}>{post.excerpt}</p>
    <div className={variant === 'editorial' ? 'blog-card__link' : 'flex items-center gap-2 text-sm font-bold text-white group-hover:text-cyan-400 transition-colors'}>
      Read Article <ChevronRight size={16} aria-hidden="true" />
    </div>
  </button>
);

export default BlogPostCard;