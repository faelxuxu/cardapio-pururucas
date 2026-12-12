import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Product } from '../types';
import { ProductSlide } from './ProductSlide';
import { ChevronUpIcon } from './Icons';

interface ProductFeedProps {
  products: Product[];
  categoryLabel: (categoryId: string) => string;
  disabled: boolean;
  onDetails: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onResetCategory: () => void;
}

export function ProductFeed({
  products,
  categoryLabel,
  disabled,
  onDetails,
  onQuickAdd,
  onResetCategory,
}: ProductFeedProps) {
  const feedRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = useCallback(() => {
    const feed = feedRef.current;
    if (!feed) return;
    const height = feed.clientHeight || 1;
    const nextIndex = Math.min(
      products.length - 1,
      Math.max(0, Math.round(feed.scrollTop / height)),
    );
    setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
  }, [products.length]);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed || products.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (Number.isFinite(index)) setActiveIndex(index);
        }
      },
      { root: feed, threshold: 0.6 },
    );

    const slides = feed.querySelectorAll<HTMLElement>('.slide');
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [products.length]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const feed = feedRef.current;
      if (!feed) return;
      const target = Math.min(products.length - 1, Math.max(0, index));
      feed.scrollTo({ top: target * feed.clientHeight, behavior: 'smooth' });
      setActiveIndex(target);
    },
    [products.length],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'PageDown':
        event.preventDefault();
        scrollToIndex(activeIndex + 1);
        break;
      case 'ArrowUp':
      case 'PageUp':
        event.preventDefault();
        scrollToIndex(activeIndex - 1);
        break;
      case 'Home':
        event.preventDefault();
        scrollToIndex(0);
        break;
      case 'End':
        event.preventDefault();
        scrollToIndex(products.length - 1);
        break;
      default:
        break;
    }
  };

  if (products.length === 0) {
    return (
      <div className="feed-empty">
        <p>Nenhum item nesta categoria por enquanto.</p>
        <button type="button" className="feed-empty__button" onClick={onResetCategory}>
          Ver o cardápio completo
        </button>
      </div>
    );
  }

  return (
    <div className="feed-wrap" inert={disabled}>

      <div
        className="feed"
        ref={feedRef}
        onScroll={updateActiveIndex}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        aria-label="Feed de produtos. Use as setas do teclado ou deslize para navegar."
      >
        {products.map((product, index) => (
          <ProductSlide
            key={product.id}
            index={index}
            product={product}
            categoryLabel={categoryLabel(product.categoryId)}
            isActive={index === activeIndex}
            isFirst={index === 0}
            onDetails={onDetails}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>

      {products.length > 1 && (
        <>
          <nav className="pager" aria-label="Navegação entre produtos">
            {products.map((product, index) => (
              <button
                key={product.id}
                type="button"
                className={`pager__button${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => scrollToIndex(index)}
                aria-label={`Ir para ${product.name}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              >
                <span aria-hidden />
              </button>
            ))}
          </nav>

          {activeIndex === 0 && (
            <div className="scroll-hint" aria-hidden>
              <ChevronUpIcon size={16} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
