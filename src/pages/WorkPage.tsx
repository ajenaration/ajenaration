import React from 'react';
import { ArrowUpRight, BookOpen, Code2, Mail } from 'lucide-react';
import DraggableCarousel from '../components/DraggableCarousel';
import ProjectCard from '../components/ui/ProjectCard';
import BlogPostCard from '../components/ui/BlogPostCard';
import { projects } from '../data/projects';
import { blogPosts } from '../data/blogPosts';
import { Project, BlogPost } from '../types';
import { useNavigation } from '../hooks/useNavigation';

interface WorkPageProps {
  onOpenProjectDetail: (project: Project) => void;
  onOpenBlogDetail: (post: BlogPost) => void;
}

const WorkPage: React.FC<WorkPageProps> = ({ onOpenProjectDetail, onOpenBlogDetail }) => {
  const { navigateTo } = useNavigation();

  return (
    <main className="work-page">
      <section className="work-page__hero">
        <div className="work-page__hero-inner">
          <p className="editorial-eyebrow">Selected work</p>
          <h1>Projects, systems &amp; stories.</h1>
          <p className="work-page__intro">
            A collection of things I’ve built, explored, and written about, spanning backend systems, creative technology, and developer education.
          </p>
          <div className="work-page__counts" aria-label="Portfolio totals">
            <span><Code2 size={16} aria-hidden="true" /> {projects.length} projects</span>
            <span><BookOpen size={16} aria-hidden="true" /> {blogPosts.length} articles</span>
          </div>
        </div>
      </section>

      <DraggableCarousel title="Selected projects" className="work-page__carousel">
        {projects.map((project) => (
          <div key={project.id} className="editorial-carousel__item editorial-carousel__item--project">
            <ProjectCard
              project={project}
              variant="editorial"
              onClick={() => onOpenProjectDetail(project)}
            />
          </div>
        ))}
      </DraggableCarousel>

      <DraggableCarousel title="Writing & technical stories" className="work-page__carousel">
        {blogPosts.map((post) => (
          <div key={post.id} className="editorial-carousel__item editorial-carousel__item--article">
            <BlogPostCard
              post={post}
              variant="editorial"
              onClick={() => onOpenBlogDetail(post)}
            />
          </div>
        ))}
      </DraggableCarousel>

      <section className="work-page__cta">
        <div className="work-page__cta-inner">
          <p className="editorial-eyebrow">Let’s work together</p>
          <h2>Engineering for developers. Stories for everyone.</h2>
          <p>
            I’m open to full-time Developer Advocate roles and thoughtful technical partnerships across developer tools and computer hardware.
          </p>
          <div className="work-page__cta-actions">
            <a href="mailto:collab@ajenaration.com" className="editorial-button editorial-button--primary">
              <Mail size={16} aria-hidden="true" /> Get in touch
            </a>
            <button type="button" onClick={() => navigateTo('sponsorship')} className="editorial-button editorial-button--light">
              Sponsorship details <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default WorkPage;
