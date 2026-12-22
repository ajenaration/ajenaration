import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Project } from '../../types';
import PortfolioDevicePreview from '../PortfolioDevicePreview';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
  variant?: 'default' | 'editorial';
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, variant = 'default' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`project-card group ${variant === 'editorial' ? 'project-card--editorial' : 'relative w-full text-left bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all cursor-pointer'}`}
  >
    <div className={variant === 'editorial' ? 'project-card__image' : 'h-48 overflow-hidden'}>
      {variant === 'default' && <div className="absolute inset-0 bg-cyan-500/10 group-hover:bg-cyan-500/0 transition-colors z-10"></div>}
      {project.previewVideoUrl ? (
        <PortfolioDevicePreview
          videoUrl={project.previewVideoUrl}
          phoneVideoUrl={project.phonePreviewVideoUrl}
          poster={project.image}
          phonePoster={project.phonePreviewPoster}
        />
      ) : (
        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      )}
    </div>
    <div className={variant === 'editorial' ? 'project-card__content' : 'p-6'}>
      <div className={variant === 'editorial' ? 'project-card__tags' : 'flex flex-wrap gap-2 mb-4'}>
        {project.tags.map(tag => (
          <span key={tag} className={variant === 'editorial' ? 'project-card__tag' : 'text-xs font-bold px-2 py-1 bg-white/5 rounded text-cyan-400'}>{tag}</span>
        ))}
      </div>
      <h3 className={variant === 'editorial' ? 'project-card__title' : 'text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors flex items-center gap-2'}>{project.title} <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" /></h3>
      <p className={variant === 'editorial' ? 'project-card__description' : 'text-gray-400 text-sm leading-relaxed'}>{project.description}</p>
    </div>
  </button>
);

export default ProjectCard;