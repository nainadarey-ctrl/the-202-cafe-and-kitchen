import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null);
  const isOpen = activeIndex !== null && items[activeIndex];
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const onKeyDown = (e) => {
        if (e.key === 'ArrowLeft') onPrev();
        if (e.key === 'ArrowRight') onNext();
      };
      window.addEventListener('keydown', onKeyDown);

      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      className="editorial-dialog"
      aria-label={current ? `Gallery view: ${current.title}` : 'Gallery view'}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {current && (
        <div className="lightbox">
          <div className="lightbox__topbar">
            <span className="lightbox__counter">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="lightbox__close"
              onClick={onClose}
              aria-label="Close lightbox"
            >
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox__stage">
            {items.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={onPrev}
                aria-label="Previous image"
              >
                <ChevronLeft size={20} strokeWidth={1.6} aria-hidden="true" />
              </button>
            )}

            <img
              src={current.src}
              alt={current.alt}
              className="lightbox__img"
            />

            {items.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={onNext}
                aria-label="Next image"
              >
                <ChevronRight size={20} strokeWidth={1.6} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="lightbox__caption">
            <p className="lightbox__title">{current.title}</p>
            <p className="lightbox__sub">{current.caption}</p>
          </div>
        </div>
      )}
    </dialog>
  );
}
