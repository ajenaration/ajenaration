import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DraggableCarouselProps {
  children: React.ReactNode;
  title: string;
  className?: string;
}

const DraggableCarousel: React.FC<DraggableCarouselProps> = ({ children, title, className = '' }) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (carouselRef.current?.offsetLeft || 0));
    setScrollLeft(carouselRef.current?.scrollLeft || 0);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    
    e.preventDefault();
    const x = e.pageX - (carouselRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setIsDragging(false);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 400;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className={`py-20 px-6 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 rounded-full"></div>
          </div>
          <p className="text-sm text-gray-400 hidden md:block">
            {isDragging ? 'Release to stop' : 'Drag to explore'}
          </p>
        </div>
        
        {/* Carousel Container */}
        <div 
          className="relative group"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#0a0a0a] to-transparent z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0a0a0a] to-transparent z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"></div>

          {/* Carousel Scroll */}
          <div
            ref={carouselRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className={`flex gap-6 overflow-x-auto scroll-smooth pb-6 -mb-6 transition-all ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            style={{
              scrollBehavior: 'smooth',
              userSelect: 'none',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {/* Hide scrollbar */}
            <style>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {children}
          </div>

          {/* Navigation Buttons */}
          {isHovering && (
            <>
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-30 p-3 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-blue-400 text-black rounded-full transition-all transform hover:scale-125 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50"
                aria-label="Scroll left"
              >
                <ChevronLeft size={24} strokeWidth={3} />
              </button>

              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-30 p-3 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black rounded-full transition-all transform hover:scale-125 shadow-lg shadow-blue-500/30 hover:shadow-blue-400/50"
                aria-label="Scroll right"
              >
                <ChevronRight size={24} strokeWidth={3} />
              </button>
            </>
          )}
        </div>

        {/* Help Text */}
        <p className="text-xs text-gray-500 mt-6 text-center md:hidden">
          Swipe left or right to explore
        </p>
      </div>
    </section>
  );
};

export default DraggableCarousel;
