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
    <section id="work" className="home-section">
      <div className="home-section__inner">
        <div className="home-section__heading">
          <div>
            <p className="home-section__eyebrow">Selected work</p>
            <h2 className="home-section__title">Things I’ve made &amp; shared</h2>
          </div>
          <div role="tablist" aria-label="Featured content" className="home-tabs">
            <button 
              role="tab"
              id="projects-tab"
              aria-controls="projects-panel"
              aria-selected={activeTab === 'projects'}
              onClick={() => setActiveTab('projects')}
              className={`home-tabs__tab ${activeTab === 'projects' ? 'is-active' : ''}`}
            >
              <Code2 size={18} /> Projects
            </button>
            <button 
              role="tab"
              id="blog-tab"
              aria-controls="blog-panel"
              aria-selected={activeTab === 'blog'}
              onClick={() => setActiveTab('blog')}
              className={`home-tabs__tab ${activeTab === 'blog' ? 'is-active' : ''}`}
            >
              <BookOpen size={18} /> Blog Posts
            </button>
          </div>
        </div>

        {activeTab === 'projects' ? (
          <div role="tabpanel" id="projects-panel" aria-labelledby="projects-tab">
            <div className="home-project-grid">
              {homepageProjects.map((project) => (
                <ProjectCard key={project.id} project={project} variant="editorial" onClick={() => onOpenProjectDetail(project)} />
              ))}
            </div>
            <div className="home-section__more">
              <button 
                onClick={() => navigateTo('work')}
                className="editorial-button editorial-button--text"
              >
                View All Projects <ArrowRight size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div role="tabpanel" id="blog-panel" aria-labelledby="blog-tab">
            <div className="home-blog-list">
              {homepageBlogPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} variant="editorial" onClick={() => onOpenBlogDetail(post)} />
              ))}
            </div>
            <div className="home-section__more">
              <button 
                onClick={() => navigateTo('work')}
                className="editorial-button editorial-button--text"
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