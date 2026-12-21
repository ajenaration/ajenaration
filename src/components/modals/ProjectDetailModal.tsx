import React from 'react';
import { X, ExternalLink, Github, Tag } from 'lucide-react';
import { Project } from '../../types';

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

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
            aria-label="Close project details"
            className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>

          {/* Image */}
          <div className="relative w-full h-48 overflow-hidden bg-gradient-to-b from-cyan-500/10 to-transparent flex-shrink-0">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-6 overflow-y-auto detail-scrollbar flex-1">
            {/* Title and Description */}
            <div>
              <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
              <p className="text-lg text-gray-300 leading-relaxed">{project.description}</p>
            </div>

            {/* Tech Stack */}
            <div>
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Technologies Used</h2>
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag: string) => (
                  <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors flex items-center gap-2">
                    <Tag size={14} />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="pt-6 border-t border-white/10">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Explore Project</h2>
              <div className="flex flex-wrap gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all"
                  >
                    <Github size={20} /> View Repository
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all"
                  >
                    <ExternalLink size={20} /> Open Interactive Demo
                  </a>
                )}
                {!project.link && !project.demoUrl && (
                  <p className="text-gray-400">No public repository or demo is available for this project.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
