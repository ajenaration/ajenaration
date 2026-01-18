import React from 'react';
import { Zap, ChevronRight, MapPin, Github, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import { TiktokIcon, BlueskyIcon } from './ui/CustomIcons';
import { socialLinks } from '../data/socialLinks';
import mainImage from '../ajenaration-main.jpg';

interface HeroProps {
  onOpenAboutModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenAboutModal }) => {
  return (
    <section id="home" className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <button 
            onClick={onOpenAboutModal}
            className="flex flex-row items-start md:items-start gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-6 uppercase tracking-widest hover:bg-cyan-500/20 transition-colors cursor-pointer w-fit"
          >
            <Zap size={12} className="flex-shrink-0 mt-0.5" />
            <span className="text-left">Available for Developer Advocate and Backend Roles</span>
          </button>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Obsessed with the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">new</span>.
          </h1>
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            Creative Technologist & Developer Advocate. I bridge the gap between complex engineering and human-centric storytelling.
          </p>
          <div className="flex flex-col md:flex-row md:flex-wrap gap-4">
            <button className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-4 rounded-xl transition-all transform hover:-translate-y-1 w-full md:w-auto">
              View Projects <ChevronRight size={20} />
            </button>
            <div className="grid grid-cols-4 md:flex md:items-center gap-2 md:gap-4 px-0 md:px-4">
              <a href={socialLinks.github} className="p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center"><Github size={24} /></a>
              <a href={socialLinks.twitter} className="p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center"><Twitter size={24} /></a>
              <a href={socialLinks.linkedin} className="p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center"><Linkedin size={24} /></a>
              <a href={socialLinks.instagram} className="p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center"><Instagram size={24} /></a>
              <a href={socialLinks.youtube} className="p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center"><Youtube size={24} /></a>
              <a href={socialLinks.tiktok} className="p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center"><TiktokIcon size={24} /></a>
              <a href={socialLinks.bluesky} className="p-2 text-gray-400 hover:text-cyan-400 hover:scale-110 transition-all duration-300 flex justify-center"><BlueskyIcon size={24} /></a>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center max-w-lg mx-auto">
          <div className="relative w-full">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>
            <img 
              src={mainImage}
              alt="Tech Setup" 
              className="relative rounded-2xl border border-white/10 shadow-2xl w-full h-[280px] md:h-[450px] object-cover object-top"
            />
          </div>
          <div className="flex items-center gap-2 mt-8 text-gray-400">
            <MapPin size={16} className="text-cyan-400" />
            <span className="text-sm font-medium">Toronto & New York</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;