import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { getCategoryById } from '../data/menu';
import { restaurant } from '../data/restaurant';
import { formatPrice } from '../lib/format';
import type { Product } from '../types';
import { CloseIcon, PhotosIcon } from './Icons';
import { PhotoViewer } from './PhotoViewer';
import { Stepper } from './Stepper';

interface ProductDetailsProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, quantity: number, addOnIds: string[]) => void;
}

export function ProductDetails({ product, onClose, onAdd }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setQuantity(1);
    setSelectedAddOnIds([]);
    setViewerIndex(null);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && viewerIndex === null) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose, viewerIndex]);

  const addOns = useMemo(() => product?.addOns ?? [], [product]);

  const photos = useMemo(
    () => (product ? [product.image, ...(product.gallery ?? [])] : []),
    [product],
  );

  const unitPrice = useMemo(() => {
    const extra = addOns
      .filter((addOn) => selectedAddOnIds.includes(addOn.id))
      .reduce((sum, addOn) => sum + addOn.price, 0);
    return (product?.price ?? 0) + extra;
  }, [addOns, product, selectedAddOnIds]);

  if (!product) return null;

  const categoryLabel = getCategoryById(product.categoryId)?.label ?? '';
  const total = unitPrice * quantity;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const handleBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="overlay overlay--bottom" onMouseDown={handleBackdrop}>
      <section
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-details-title"
      >
        <div className="sheet__hero">
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
          <div className="sheet__hero-shade" aria-hidden />
          {product.badge && <span className="sheet__badge">{product.badge}</span>}
          <button
            type="button"
            className="icon-button sheet__close"
            onClick={onClose}
            aria-label="Fechar detalhes"
            ref={closeRef}
          >
            <CloseIcon />
          </button>
          {photos.length > 1 && (
            <button
              type="button"
              className="sheet__photos-button"
              onClick={() => setViewerIndex(0)}
            >
              <PhotosIcon size={15} />
              Ver mais fotos
              <span className="sheet__photos-count">{photos.length}</span>
            </button>
          )}
        </div>

        <div className="sheet__body">
          <p className="sheet__eyebrow">
            {categoryLabel} · {product.serves} · {product.prepTime}
          </p>
          <h2 id="product-details-title" className="sheet__title">
            {product.name}
          </h2>
          <p className="sheet__price">
            {formatPrice(unitPrice)}
            {selectedAddOnIds.length > 0 && <span> com adicionais</span>}
          </p>
          <p className="sheet__description">{product.description}</p>

          <p className="sheet__hint">{restaurant.serviceNote}</p>

          {photos.length > 1 && (
            <section className="sheet__section">
              <h3>Fotos do prato</h3>
              <div className="photo-strip">
                {photos.map((photo, photoIndex) => (
                  <button
                    key={photo}
                    type="button"
                    className="photo-strip__item"
                    onClick={() => setViewerIndex(photoIndex)}
                    aria-label={`Ver foto ${photoIndex + 1} de ${photos.length}`}
                  >
                    <img src={photo} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="sheet__section">
            <h3>Ingredientes</h3>
            <ul className="chips">
              {product.ingredients.map((ingredient) => (
                <li key={ingredient} className="chip">
                  {ingredient}
                </li>
              ))}
            </ul>
          </section>

          {addOns.length > 0 && (
            <fieldset className="sheet__section sheet__fieldset">
              <legend>
                Adicionais <span className="sheet__optional">opcional</span>
              </legend>
              {addOns.map((addOn) => {
                const checked = selectedAddOnIds.includes(addOn.id);
                return (
                  <label
                    key={addOn.id}
                    className={`option${checked ? ' is-selected' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddOn(addOn.id)}
                    />
                    <span className="option__name">{addOn.name}</span>
                    <span className="option__price">
                      {addOn.price === 0 ? 'Grátis' : `+ ${formatPrice(addOn.price)}`}
                    </span>
                  </label>
                );
              })}
            </fieldset>
          )}
        </div>

        <footer className="sheet__footer">
          <Stepper
            value={quantity}
            label={product.name}
            onIncrement={() => setQuantity((current) => Math.min(99, current + 1))}
            onDecrement={() => setQuantity((current) => Math.max(1, current - 1))}
          />
          <button
            type="button"
            className="primary-button"
            onClick={() => onAdd(product, quantity, selectedAddOnIds)}
          >
            Adicionar · {formatPrice(total)}
          </button>
        </footer>
      </section>

      {viewerIndex !== null && (
        <PhotoViewer
          photos={photos}
          startIndex={viewerIndex}
          title={product.name}
          onClose={() => setViewerIndex(null)}
          onBackToMenu={onClose}
        />
      )}
    </div>
  );
}
