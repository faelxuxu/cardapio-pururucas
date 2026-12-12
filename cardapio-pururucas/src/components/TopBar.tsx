import { restaurant } from '../data/restaurant';
import { formatPrice } from '../lib/format';
import type { Category } from '../types';
import { CategoryTabs } from './CategoryTabs';
import { ReceiptIcon } from './Icons';

interface TopBarProps {
  categories: Category[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
  itemCount: number;
  total: number;
  onOpenCart: () => void;
}

export function TopBar({
  categories,
  activeCategoryId,
  onSelectCategory,
  itemCount,
  total,
  onOpenCart,
}: TopBarProps) {
  return (
    <header className="top-bar">
      <div className="top-bar__inner">
        <div className="brand" aria-label={restaurant.name}>
          <img
            className="brand__mark"
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt={restaurant.name}
            width={36}
            height={44}
          />
        </div>

        <div className="top-bar__actions">
          <button
            type="button"
            className="top-bar__action cart-button"
            onClick={onOpenCart}
            aria-label={
              itemCount > 0
                ? `Abrir pedido: ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}, ${formatPrice(total)}`
                : 'Abrir pedido, lista vazia'
            }
          >
            <ReceiptIcon size={20} />
            {itemCount > 0 && (
              <span className="cart-button__badge" aria-hidden>
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <CategoryTabs
        categories={categories}
        activeId={activeCategoryId}
        onSelect={onSelectCategory}
      />
    </header>
  );
}
