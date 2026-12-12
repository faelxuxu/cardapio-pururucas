import { useEffect, useState, type PointerEvent } from 'react';
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface PhotoViewerProps {
  photos: string[];
  startIndex: number;
  title: string;
  /** Fecha só as fotos e volta ao detalhe do prato. */
  onClose: () => void;
  /** Fecha as fotos e o detalhe, voltando ao cardápio. */
  onBackToMenu: () => void;
}

/** Galeria em tela cheia: só fotos, sem texto por cima das imagens. */
export function PhotoViewer({
  photos,
  startIndex,
  title,
  onClose,
  onBackToMenu,
}: PhotoViewerProps) {
  const [index, setIndex] = useState(startIndex);
  const [dragX, setDragX] = useState<number | null>(null);

  useEffect(() => {
    setIndex(startIndex);
  }, [startIndex]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        setIndex((current) => Math.min(photos.length - 1, current + 1));
      }
      if (event.key === 'ArrowLeft') {
        setIndex((current) => Math.max(0, current - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, photos.length]);

  const goTo = (direction: -1 | 1) =>
    setIndex((current) => Math.min(photos.length - 1, Math.max(0, current + direction)));

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setDragX(event.clientX);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragX === null) return;
    const delta = event.clientX - dragX;
    setDragX(null);
    if (Math.abs(delta) < 40) return;
    goTo(delta < 0 ? 1 : -1);
  };

  return (
    <div
      className="photo-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Fotos de ${title}`}
    >
      <header className="photo-viewer__bar">
        <button
          type="button"
          className="photo-viewer__back"
          onClick={onBackToMenu}
          autoFocus
        >
          <ArrowLeftIcon size={17} />
          Voltar ao cardápio
        </button>
        <span className="photo-viewer__count">
          {index + 1} / {photos.length}
        </span>
      </header>

      <div
        className="photo-viewer__stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => setDragX(null)}
      >
        <img
          key={photos[index]}
          src={photos[index]}
          alt={`${title} — foto ${index + 1} de ${photos.length}`}
          draggable={false}
          decoding="async"
        />
        {index > 0 && (
          <button
            type="button"
            className="photo-viewer__nav photo-viewer__nav--prev"
            onClick={() => goTo(-1)}
            aria-label="Foto anterior"
          >
            <ChevronLeftIcon size={22} />
          </button>
        )}
        {index < photos.length - 1 && (
          <button
            type="button"
            className="photo-viewer__nav photo-viewer__nav--next"
            onClick={() => goTo(1)}
            aria-label="Próxima foto"
          >
            <ChevronRightIcon size={22} />
          </button>
        )}
      </div>

      <footer className="photo-viewer__footer">
        {photos.map((photo, photoIndex) => (
          <button
            key={photo}
            type="button"
            className={`photo-viewer__dot${photoIndex === index ? ' is-active' : ''}`}
            onClick={() => setIndex(photoIndex)}
            aria-label={`Ver foto ${photoIndex + 1}`}
            aria-current={photoIndex === index}
          />
        ))}
      </footer>
    </div>
  );
}
