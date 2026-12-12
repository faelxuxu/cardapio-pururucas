import { useEffect, type MouseEvent } from 'react';
import { useCart } from '../context/CartContext';
import { restaurant } from '../data/restaurant';
import { formatPrice } from '../lib/format';
import { CloseIcon } from './Icons';

interface WaiterViewProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Tela clara e grande com a lista do pedido, para mostrar ao garçom no salão.
 */
export function WaiterView({ open, onClose }: WaiterViewProps) {
  const { lines, itemCount, total, tableNumber, setTableNumber, clear } = useCart();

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
    <div className="overlay overlay--waiter" onMouseDown={handleBackdrop}>
      <section
        className="waiter"
        role="dialog"
        aria-modal="true"
        aria-labelledby="waiter-title"
      >
        <header className="waiter__header">
          <div className="waiter__heading">
            <img
              className="waiter__mark"
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt=""
              aria-hidden
              width={34}
              height={42}
            />
            <div>
              <p className="waiter__eyebrow">Pedido para o garçom</p>
              <h2 id="waiter-title" className="waiter__title">
                {restaurant.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            className="waiter__close"
            onClick={onClose}
            aria-label="Fechar lista do pedido"
          >
            <CloseIcon size={20} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="waiter__empty">
            <p className="waiter__empty-title">Nenhum item na lista</p>
            <p className="waiter__empty-text">
              Volte ao cardápio e toque em “Adicionar” nos itens que você quer.
            </p>
            <button type="button" className="primary-button" onClick={onClose}>
              Voltar ao cardápio
            </button>
          </div>
        ) : (
          <>
            <div className="waiter__table">
              <label className="waiter__table-label" htmlFor="waiter-table">
                Número da mesa <span>(opcional)</span>
              </label>
              <input
                id="waiter-table"
                className="waiter__table-input"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                maxLength={3}
                placeholder="Ex.: 12"
                value={tableNumber}
                onChange={(event) => setTableNumber(event.target.value)}
              />
            </div>

            <ol className="waiter__list">
              {lines.map((line, index) => (
                <li className="waiter-line" key={line.key}>
                  <span className="waiter-line__number" aria-hidden>
                    {index + 1}
                  </span>
                  <div className="waiter-line__body">
                    <p className="waiter-line__name">
                      <span className="waiter-line__qty">{line.quantity}×</span>{' '}
                      {line.product.name}
                    </p>
                    {line.addOns.length > 0 && (
                      <p className="waiter-line__addons">
                        + {line.addOns.map((addOn) => addOn.name).join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="waiter-line__price">{formatPrice(line.lineTotal)}</span>
                </li>
              ))}
            </ol>

            <footer className="waiter__footer">
              <div className="waiter__total">
                <span>
                  {tableNumber ? `Mesa ${tableNumber} · ` : ''}
                  {itemCount} {itemCount === 1 ? 'item' : 'itens'} · Total
                </span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p className="waiter__note">{restaurant.serviceNote}</p>
              <button type="button" className="primary-button waiter__done" onClick={onClose}>
                Voltar ao cardápio
              </button>
              <button type="button" className="waiter__clear" onClick={clear}>
                Limpar lista
              </button>
            </footer>
          </>
        )}
      </section>
    </div>
  );
}
