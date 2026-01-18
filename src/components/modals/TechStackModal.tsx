import React from 'react';
import { X, ArrowLeft } from 'lucide-react';
import { fullTechStack } from '../../data/techStack';

interface TechStackModalProps {
  isOpen: boolean;
  onClose: () => void;
  terminalInput: string;
  setTerminalInput: (val: string) => void;
}

const TechStackModal: React.FC<TechStackModalProps> = ({ isOpen, onClose, terminalInput, setTerminalInput }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.2);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #22d3ee;
          border-radius: 3px;
          box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #06b6d4;
          box-shadow: 0 0 12px rgba(34, 211, 238, 1);
        }
      `}</style>
      <div className="relative w-full max-w-2xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <div className="bg-[#0a0a0a] w-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a] sticky top-0 z-10">
            <div className="flex items-center gap-4 flex-1">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="font-mono text-xs md:text-sm flex items-center gap-2 flex-1 min-w-0">
                <span className="text-cyan-400">~</span>
                <span className="text-white">/tech-stack</span>
                <span className="text-gray-500">$</span>
                <input 
                  type="text" 
                  value={terminalInput} 
                  onChange={(e) => setTerminalInput(e.target.value)} 
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && terminalInput.trim() === 'cd ..') {
                      setTerminalInput('');
                      onClose();
                    }
                  }}
                  className="bg-transparent border-none outline-none text-white flex-1 focus:ring-0 placeholder:text-gray-700 min-w-0" placeholder="type 'cd ..' to go back" autoFocus />
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0 ml-2">
              <button onClick={() => { setTerminalInput(''); onClose(); }} className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-400 hover:text-white transition-colors"><ArrowLeft size={14} /> Back</button>
            </div>
          </div>
          <div className="p-6 md:p-8 space-y-8 bg-[#0a0a0a] max-h-[calc(90vh-80px)] overflow-y-auto custom-scrollbar">
            {Object.entries(fullTechStack).map(([category, techs]) => (
              <div key={category}>
                <h3 className="text-xs md:text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {techs.map((tech) => (
                    <span key={tech} className="px-3 md:px-4 py-1.5 md:py-2 bg-white/5 border border-white/10 rounded-lg text-xs md:text-sm font-medium text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStackModal;