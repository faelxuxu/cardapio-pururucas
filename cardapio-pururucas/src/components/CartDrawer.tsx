import { useEffect, type MouseEvent } from 'react';
import { useCart } from '../context/CartContext';
import { restaurant } from '../data/restaurant';
import { formatPrice } from '../lib/format';
import { CloseIcon, ReceiptIcon, TrashIcon } from './Icons';
import { Stepper } from './Stepper';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onShowWaiter: () => void;
}

export function CartDrawer({ open, onClose, onShowWaiter }: CartDrawerProps) {
  const { lines, itemCount, subtotal, increment, decrement, remove, clear } = useCart();

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="overlay overlay--right" onMouseDown={handleBackdrop}>
      <aside className="cart" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="cart__header">
          <div>
            <p className="cart__eyebrow">{restaurant.name}</p>
            <h2 id="cart-title">Seu pedido</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Fechar pedido">
            <CloseIcon />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="cart__empty">
            <div className="cart__empty-icon" aria-hidden>
              <ReceiptIcon size={26} />
            </div>
            <p className="cart__empty-title">Seu pedido está vazio</p>
            <p className="cart__empty-text">
              Deslize o cardápio e toque em “Adicionar” nos itens que você quer.
            </p>
            <button type="button" className="primary-button" onClick={onClose}>
              Ver o cardápio
            </button>
          </div>
        ) : (
          <>
            <div className="cart__list">
              {lines.map((line) => (
                <article className="cart-item" key={line.key}>
                  <img
                    className="cart-item__image"
                    src={line.product.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="cart-item__info">
                    <div className="cart-item__top">
                      <h3>{line.product.name}</h3>
                      <span>{formatPrice(line.lineTotal)}</span>
                    </div>
                    {line.addOns.length > 0 && (
                      <p className="cart-item__addons">
                        + {line.addOns.map((addOn) => addOn.name).join(', ')}
                      </p>
                    )}
                    <div className="cart-item__controls">
                      <Stepper
                        small
                        value={line.quantity}
                        label={line.product.name}
                        onIncrement={() => increment(line.key)}
                        onDecrement={() => decrement(line.key)}
                      />
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => remove(line.key)}
                        aria-label={`Remover ${line.product.name} do pedido`}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <footer className="cart__footer">
              <div className="cart__row">
                <span>
                  Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
                </span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart__row cart__row--total">
                <span>Total</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="cart__note">{restaurant.serviceNote}</p>
              <button
                type="button"
                className="primary-button primary-button--full"
                onClick={onShowWaiter}
              >
                <ReceiptIcon />
                Mostrar ao garçom
              </button>
              <button type="button" className="text-button" onClick={clear}>
                Limpar pedido
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
