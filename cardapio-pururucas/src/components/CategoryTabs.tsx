import { useEffect, useRef } from 'react';
import type { Category } from '../types';

interface CategoryTabsProps {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function CategoryTabs({ categories, activeId, onSelect }: CategoryTabsProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const activeTab = listRef.current?.querySelector<HTMLButtonElement>(
      `[data-category="${activeId}"]`,
    );
    activeTab?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [activeId]);

  return (
    <nav className="category-tabs" aria-label="Categorias do cardápio">
      <ul className="category-tabs__list" ref={listRef}>
        {categories.map((category) => {
          const isActive = category.id === activeId;
          return (
            <li key={category.id}>
              <button
                type="button"
                data-category={category.id}
                className={`category-tabs__tab${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onSelect(category.id)}
              >
                {category.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
