import React from 'react';
import { X, Github, ExternalLink, Tag } from 'lucide-react';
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

            {/* Extended Description */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-cyan-400">Project Highlights</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>Built with cutting-edge technologies for optimal performance and scalability</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>Designed for real-world use cases with practical implementation</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>Combines hardware and software expertise for innovative solutions</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>Open-source components and community-driven development</span>
                </li>
              </ul>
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
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Explore This Project</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={project.link || 'https://github.com/ajenaration'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all"
                >
                  <Github size={20} /> View on GitHub
                </a>
                <a 
                  href="#" 
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all"
                >
                  <ExternalLink size={20} /> Live Demo
                </a>
              </div>
            </div>

            {/* Impact Section */}
            <div className="pt-6 border-t border-white/10">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Impact & Learnings</h2>
              <p className="text-gray-300 leading-relaxed">
                This project demonstrates my ability to bridge the gap between complex technical challenges and elegant solutions. It showcases full-stack expertise, from infrastructure design to user-facing interfaces, all while maintaining a focus on developer experience and accessibility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
