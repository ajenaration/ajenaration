import React, { useState } from 'react';
import DraggableCarousel from '../components/DraggableCarousel';
import ProjectCard from '../components/ui/ProjectCard';
import BlogPostCard from '../components/ui/BlogPostCard';
import ProjectDetailModal from '../components/modals/ProjectDetailModal';
import BlogPostDetailModal from '../components/modals/BlogPostDetailModal';
import { projects } from '../data/projects';
import { blogPosts } from '../data/blogPosts';
import { Code2, BookOpen, Github, Mail } from 'lucide-react';
import { Project, BlogPost } from '../types';

const WorkPage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsProjectModalOpen(true);
  };

  const handleBlogClick = (post: BlogPost) => {
    setSelectedPost(post);
    setIsBlogModalOpen(true);
  };
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <div className="pt-32 pb-16 px-6 bg-gradient-to-b from-cyan-500/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-6">
              <Code2 size={16} />
              <span className="text-sm font-bold">MY PORTFOLIO</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Creative & Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Excellence</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed mb-8">
            Explore my projects and articles where I blend hardware, software, and storytelling. Each piece represents a learning journey and a step toward making technology more accessible.
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-lg border border-white/10">
              <Code2 className="text-cyan-400" size={20} />
              <div>
                <p className="text-xs text-gray-400">Projects</p>
                <p className="text-lg font-bold">{projects.length}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-lg border border-white/10">
              <BookOpen className="text-cyan-400" size={20} />
              <div>
                <p className="text-xs text-gray-400">Articles</p>
                <p className="text-lg font-bold">{blogPosts.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DraggableCarousel title="Featured Projects">
        {projects.map((project) => (
          <div key={project.id} className="flex-shrink-0 w-full md:w-[400px]">
            <ProjectCard 
              project={project} 
              onClick={() => handleProjectClick(project)}
            />
          </div>
        ))}
      </DraggableCarousel>

      <DraggableCarousel title="Blog Posts & Articles">
        {blogPosts.map((post) => (
          <div key={post.id} className="flex-shrink-0 w-full md:w-[500px]">
            <BlogPostCard 
              post={post}
              onClick={() => handleBlogClick(post)}
            />
          </div>
        ))}
      </DraggableCarousel>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-t from-cyan-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center backdrop-blur-sm">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's collaborate</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you're looking for a technical speaker, content creator, or developer advocate partnership, I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://github.com/ajenaration" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-cyan-400 transition-all">
                <Github size={20} /> GitHub
              </a>
              <a href="mailto:collab@ajenaration.com" className="flex items-center justify-center gap-2 px-8 py-3 bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold rounded-xl hover:bg-cyan-500/30 transition-all">
                <Mail size={20} /> Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Modals */}
      <ProjectDetailModal 
        project={selectedProject}
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
      />
      
      <BlogPostDetailModal 
        post={selectedPost}
        isOpen={isBlogModalOpen}
        onClose={() => setIsBlogModalOpen(false)}
      />
    </main>
  );
};

export default WorkPage;
