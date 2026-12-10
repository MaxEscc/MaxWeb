import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function ImageViewer({ title, photos, initialIndex, onClose }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  const move = (step) => setIndex(current => (current + step + photos.length) % photos.length);

  return (
    <dialog
      ref={dialog}
      className="image-viewer"
      aria-label={`Capturas de ${title}`}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <header className="viewer-header">
        <h2>{title}</h2>
        <button type="button" onClick={onClose} autoFocus aria-label="Cerrar pantalla completa">Cerrar ×</button>
      </header>
      <div className="viewer-image">
        <Image src={photos[index]} alt={`${title}, captura ${index + 1}`} fill sizes="100vw" quality={95} priority style={{ objectFit: 'contain' }} />
      </div>
      <footer className="viewer-controls">
        <button type="button" onClick={() => move(-1)} disabled={photos.length < 2} aria-label="Imagen anterior">←</button>
        <span aria-live="polite">{index + 1} / {photos.length}</span>
        <button type="button" onClick={() => move(1)} disabled={photos.length < 2} aria-label="Imagen siguiente">→</button>
      </footer>
    </dialog>
  );
}
