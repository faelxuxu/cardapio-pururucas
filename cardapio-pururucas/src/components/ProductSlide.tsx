import { formatPrice } from '../lib/format';
import type { Product } from '../types';
import { InfoIcon, PlusIcon } from './Icons';

interface ProductSlideProps {
  index: number;
  product: Product;
  categoryLabel: string;
  isActive: boolean;
  isFirst: boolean;
  onDetails: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductSlide({
  index,
  product,
  categoryLabel,
  isActive,
  isFirst,
  onDetails,
  onQuickAdd,
}: ProductSlideProps) {
  return (
    <article
      data-index={index}
      className={`slide${isActive ? ' is-active' : ''}`}
      aria-roledescription="produto"
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
    >
      <div className="slide__media">
        <img
          src={product.image}
          alt={product.name}
          loading={isFirst ? 'eager' : 'lazy'}
          fetchPriority={isFirst ? 'high' : 'auto'}
          decoding="async"
          draggable={false}
        />
      </div>
      <div className="slide__shade" aria-hidden />

      <div className="slide__content">
        <div className="slide__meta">
          <span className="slide__category">{categoryLabel}</span>
          <span className="slide__dot" aria-hidden />
          <span>{product.prepTime}</span>
          <span className="slide__dot" aria-hidden />
          <span>{product.serves}</span>
        </div>

        <h2 className="slide__title">{product.name}</h2>
        <p className="slide__description">{product.shortDescription}</p>

        <div className="slide__actions">
          <div className="slide__price">
            <span className="slide__price-label">{product.badge ?? 'A partir de'}</span>
            <strong>{formatPrice(product.price)}</strong>
          </div>

          <button
            type="button"
            className="slide__details"
            onClick={() => onDetails(product)}
            aria-label={`Ver detalhes de ${product.name}`}
          >
            <InfoIcon />
          </button>

          <button
            type="button"
            className="slide__add"
            onClick={() => onQuickAdd(product)}
          >
            <PlusIcon />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}
