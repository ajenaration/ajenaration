import React, { useState } from 'react';
import { Code2, BookOpen, ArrowRight } from 'lucide-react';
import { useNavigation } from '../hooks/useNavigation';
import { homepageProjects } from '../data/homepageProjects';
import { homepageBlogPosts } from '../data/homepageBlogPosts';
import ProjectCard from './ui/ProjectCard';
import BlogPostCard from './ui/BlogPostCard';
import { Project, BlogPost } from '../types';

interface ContentSwitcherProps {
  onOpenProjectDetail: (project: Project) => void;
  onOpenBlogDetail: (post: BlogPost) => void;
}

const ContentSwitcher: React.FC<ContentSwitcherProps> = ({ onOpenProjectDetail, onOpenBlogDetail }) => {
  const { navigateTo } = useNavigation();
  const [activeTab, setActiveTab] = useState<'projects' | 'blog'>('projects');

  return (
    <section id="work" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center mb-16">
          <div role="tablist" aria-label="Featured content" className="inline-flex p-1 bg-white/5 rounded-2xl border border-white/10">
            <button 
              role="tab"
              id="projects-tab"
              aria-controls="projects-panel"
              aria-selected={activeTab === 'projects'}
              onClick={() => setActiveTab('projects')}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'projects' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-gray-400 hover:text-white'}`}
            >
              <Code2 size={18} /> Projects
            </button>
            <button 
              role="tab"
              id="blog-tab"
              aria-controls="blog-panel"
              aria-selected={activeTab === 'blog'}
              onClick={() => setActiveTab('blog')}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'blog' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'text-gray-400 hover:text-white'}`}
            >
              <BookOpen size={18} /> Blog Posts
            </button>
          </div>
        </div>

        {activeTab === 'projects' ? (
          <div role="tabpanel" id="projects-panel" aria-labelledby="projects-tab">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {homepageProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onClick={() => onOpenProjectDetail(project)} />
              ))}
            </div>
            <div className="flex justify-center">
              <button 
                onClick={() => navigateTo('work')}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold rounded-xl transition-all transform hover:scale-105"
              >
                View All Projects <ArrowRight size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div role="tabpanel" id="blog-panel" aria-labelledby="blog-tab">
            <div className="max-w-3xl mx-auto space-y-6 mb-12">
              {homepageBlogPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} onClick={() => onOpenBlogDetail(post)} />
              ))}
            </div>
            <div className="flex justify-center">
              <button 
                onClick={() => navigateTo('work')}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold rounded-xl transition-all transform hover:scale-105"
              >
                View All Articles <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContentSwitcher;