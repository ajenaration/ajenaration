import React from 'react';
import { X, ExternalLink, Calendar, Clock, User } from 'lucide-react';
import { BlogPost } from '../../types';

interface BlogPostDetailModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

const BlogPostDetailModal: React.FC<BlogPostDetailModalProps> = ({ post, isOpen, onClose }) => {
  if (!isOpen || !post) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <style>{`
        .detail-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .detail-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.2);
          border-radius: 3px;
        }
        .detail-scrollbar::-webkit-scrollbar-thumb {
          background: #22d3ee;
          border-radius: 3px;
          box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
        }
        .detail-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
          box-shadow: 0 0 12px rgba(34, 211, 238, 1);
        }
      `}</style>
      <div className="relative w-full max-w-2xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>
        <div className="bg-[#0a0a0a] w-full rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>

          {/* Header */}
          <div className="p-8 bg-gradient-to-b from-cyan-500/10 to-transparent border-b border-white/10 flex-shrink-0">
            <div className="space-y-4">
              {/* Meta Info */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-cyan-400" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-cyan-400" />
                  {post.readTime}
                </div>
                <div className="flex items-center gap-2">
                  <User size={16} className="text-cyan-400" />
                  {post.platform}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl font-bold leading-tight">{post.title}</h1>
              
              {/* Excerpt */}
              <p className="text-lg text-gray-300 leading-relaxed">{post.excerpt}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1">
            {/* Article Content */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-cyan-400">Key Insights</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  This article explores important aspects of modern development and technology trends. Whether you're a seasoned engineer or just starting your journey, there are valuable takeaways here.
                </p>
                <p>
                  Throughout this piece, we delve into practical applications, real-world challenges, and innovative solutions that can help you stay ahead in the rapidly evolving tech landscape.
                </p>
                <p>
                  The intersection of technology and human creativity is where the most exciting innovations happen. This article attempts to bridge that gap and provide actionable insights.
                </p>
              </div>
            </section>

            {/* Topics Covered */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-cyan-400">Topics Covered</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">→</span>
                  <span>Understanding the fundamentals and core concepts</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">→</span>
                  <span>Practical implementation strategies and best practices</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">→</span>
                  <span>Real-world case studies and use cases</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">→</span>
                  <span>Future trends and emerging technologies</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">→</span>
                  <span>Resources and tools for further learning</span>
                </li>
              </ul>
            </section>

            {/* Takeaway */}
            <section className="space-y-4 p-6 bg-white/5 border border-white/10 rounded-lg">
              <h2 className="text-xl font-bold text-cyan-400">Main Takeaway</h2>
              <p className="text-gray-300 leading-relaxed">
                The key to success in technology is continuous learning and adaptation. By understanding these concepts and applying them thoughtfully to your projects, you can build more robust, scalable, and user-friendly solutions.
              </p>
            </section>

            {/* Read Full Article */}
            <div className="pt-6 border-t border-white/10">
              <a 
                href={post.url || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all"
              >
                <ExternalLink size={20} /> 
                Read Full Article on {post.platform}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostDetailModal;
