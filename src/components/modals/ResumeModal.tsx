import React, { useState } from 'react';
import { X, Download, Copy, Check } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm resume-modal-overlay" onClick={onClose}>
      <div className="relative w-full max-w-5xl h-[85vh]" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-window bg-[#0a0a0a] w-full h-full rounded-2xl border border-white/10 flex flex-col shadow-2xl relative overflow-hidden">
          <div className="resume-modal-header flex items-center justify-between p-4 border-b border-white/10 bg-[#1a1a1a]">
            <p className="resume-modal-title">Résumé &amp; contact</p>
            <div className="flex items-center gap-4">
              <a href="/ayana-n-resume.pdf" download className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors"><Download size={14} /> Download PDF</a>
              <button onClick={() => { navigator.clipboard.writeText("work@ajenaration.com"); setIsEmailCopied(true); setTimeout(() => setIsEmailCopied(false), 2000); }} className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-colors">{isEmailCopied ? <Check size={14} /> : <Copy size={14} />}{isEmailCopied ? "Copied!" : "Copy Email"}</button>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"><X size={20} /></button>
            </div>
          </div>
          <div className="resume-modal-body flex-1 bg-[#1a1a1a] p-1 overflow-hidden">
            <iframe src="/ayana-n-resume.pdf" className="w-full h-full rounded-lg bg-white" title="Resume PDF" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;