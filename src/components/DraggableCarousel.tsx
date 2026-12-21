import React, { useRef, useState } from 'react';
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

  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    carouselRef.current.scrollLeft = scrollLeft - (x - startX) * 2;
  };

  const scroll = (direction: 'left' | 'right') => {
    carouselRef.current?.scrollBy({
      left: direction === 'left' ? -400 : 400,
      behavior: 'smooth',
    });
  };

  return (
    <section className={`editorial-carousel ${className}`}>
      <div className="editorial-carousel__inner">
        <header className="editorial-carousel__header">
          <div>
            <p className="editorial-eyebrow">Browse the collection</p>
            <h2>{title}</h2>
          </div>
          <p className="editorial-carousel__hint">
            {isDragging ? 'Release to stop' : 'Drag or use arrows to explore'}
          </p>
        </header>

        <div
          className="editorial-carousel__frame"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            setIsDragging(false);
          }}
        >
          <div
            ref={carouselRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className={`editorial-carousel__track ${isDragging ? 'is-dragging' : ''}`}
            style={{ userSelect: 'none' }}
          >
            {children}
          </div>

          {isHovering && (
            <div className="editorial-carousel__controls">
              <button type="button" onClick={() => scroll('left')} aria-label="Scroll left">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => scroll('right')} aria-label="Scroll right">
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        <p className="editorial-carousel__mobile-hint">Swipe to explore</p>
      </div>
    </section>
  );
};

export default DraggableCarousel;
