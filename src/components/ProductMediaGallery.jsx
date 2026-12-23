import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Play } from 'lucide-react';
import CraftFilmPlayer from './CraftFilmPlayer';

export default function ProductMediaGallery({
  product,
  film,
  activeIndex,
  onChangeIndex,
  autoPlaySignal
}) {
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const axisLockedRef = useRef(null);
  const viewportRef = useRef(null);

  const slides = film
    ? [
        {
          id: 'hero',
          type: 'image',
          src: product.image,
          alt: product.name,
          caption: `${product.state.toUpperCase()} / INDIA`,
          thumbLabel: 'Photo'
        },
        {
          id: 'film',
          type: 'film',
          src: film.processImage,
          alt: `${product.name} making film`,
          thumbLabel: film.durationLabel
        },
        {
          id: 'process',
          type: 'image',
          src: film.processImage,
          alt: `${product.name} artisan workshop process`,
          caption: film.processLabel.toUpperCase(),
          thumbLabel: 'Making'
        },
        {
          id: 'detail',
          type: 'image',
          src: film.detailImage,
          alt: `${product.name} intricate detail`,
          caption: film.detailLabel.toUpperCase(),
          thumbLabel: 'Detail'
        }
      ]
    : [
        {
          id: 'hero',
          type: 'image',
          src: product.image,
          alt: product.name,
          caption: `${product.state.toUpperCase()} / INDIA`,
          thumbLabel: 'Photo'
        }
      ];

  const total = slides.length;

  useEffect(() => {
    setDragOffset(0);
    setIsDragging(false);
  }, [product.slug]);

  const goTo = (nextIdx) => {
    const wrapped = (nextIdx + total) % total;
    onChangeIndex(wrapped);
  };

  const handleTouchStart = (e) => {
    if (total <= 1) return;
    if (e.target.closest('.film-controls, button, a')) return;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    axisLockedRef.current = null;
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - startXRef.current;
    const dy = e.touches[0].clientY - startYRef.current;
    if (!axisLockedRef.current) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        axisLockedRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
    }
    if (axisLockedRef.current === 'x') {
      setDragOffset(dx);
    }
  };

  const finishSwipe = () => {
    if (!isDragging) return;
    const threshold = 55;
    if (axisLockedRef.current === 'x') {
      if (dragOffset <= -threshold && activeIndex < total - 1) {
        onChangeIndex(activeIndex + 1);
      } else if (dragOffset >= threshold && activeIndex > 0) {
        onChangeIndex(activeIndex - 1);
      }
    }
    setIsDragging(false);
    setDragOffset(0);
    axisLockedRef.current = null;
  };

  const handleMouseDown = (e) => {
    if (total <= 1) return;
    if (e.target.closest('.film-controls, button, a')) return;
    startXRef.current = e.clientX;
    axisLockedRef.current = 'x';
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || axisLockedRef.current !== 'x') return;
    setDragOffset(e.clientX - startXRef.current);
  };

  const handleKeyDown = (e) => {
    if (total <= 1) return;
    if (e.key === 'ArrowRight') goTo(activeIndex + 1);
    if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
  };

  return (
    <div
      className="media-gallery"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${product.name} media gallery`}
    >
      <div
        ref={viewportRef}
        className={`gallery-viewport ${isDragging ? 'is-dragging' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={finishSwipe}
        onTouchCancel={finishSwipe}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={finishSwipe}
        onMouseLeave={finishSwipe}
      >
        <div
          className="gallery-track"
          style={{
            transform: `translate3d(calc(${-activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
            transition: isDragging
              ? 'none'
              : 'transform 0.48s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          {slides.map((slide, idx) => (
            <div className="gallery-slide" key={slide.id}>
              {slide.type === 'film' ? (
                <CraftFilmPlayer
                  product={product}
                  film={film}
                  isActive={activeIndex === idx}
                  autoPlaySignal={autoPlaySignal}
                />
              ) : (
                <div className="detail-image">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    draggable={false}
                  />
                  <span className="detail-image-caption">{slide.caption}</span>
                  {idx === 0 && film && (
                    <button
                      type="button"
                      className="gallery-film-hint"
                      onClick={(e) => {
                        e.stopPropagation();
                        onChangeIndex(1);
                      }}
                    >
                      <Film size={13} />
                      <span>Making film · {film.durationLabel}</span>
                      <ChevronRight size={13} />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Left / Right navigation arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              className="gallery-nav gallery-nav-prev"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous media"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              className="gallery-nav gallery-nav-next"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next media"
            >
              <ChevronRight size={19} />
            </button>
            <span className="gallery-counter">
              {activeIndex + 1} / {total}
            </span>
          </>
        )}
      </div>

      {/* Thumbnail strip right under the viewer — Slide 2 highlighted with film badge */}
      {total > 1 && (
        <div className="gallery-thumbs" role="tablist" aria-label="Product views">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              className={`gallery-thumb ${activeIndex === idx ? 'active' : ''} ${
                slide.type === 'film' ? 'is-film-thumb' : ''
              }`}
              onClick={() => onChangeIndex(idx)}
            >
              <img src={slide.src} alt="" />
              {slide.type === 'film' && (
                <span className="thumb-play-badge" aria-hidden="true">
                  <Play size={12} fill="currentColor" />
                </span>
              )}
              <span className="thumb-label">{slide.thumbLabel}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
