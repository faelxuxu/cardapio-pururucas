import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetails } from './components/ProductDetails';
import { ProductFeed } from './components/ProductFeed';
import { TopBar } from './components/TopBar';
import { WaiterView } from './components/WaiterView';
import { useCart } from './context/CartContext';
import { categories, getCategoryById, getProductsByCategory } from './data/menu';
import type { Product } from './types';

export default function App() {
  const { itemCount, total, addItem } = useCart();
  const [categoryId, setCategoryId] = useState('todos');
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [waiterOpen, setWaiterOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  const products = useMemo(() => getProductsByCategory(categoryId), [categoryId]);

  const notify = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const categoryLabel = useCallback(
    (id: string) => getCategoryById(id)?.label ?? '',
    [],
  );

  const handleOpenDetails = useCallback((product: Product) => {
    setDetailProduct(product);
  }, []);

  const handleCloseDetails = useCallback(() => setDetailProduct(null), []);

  const handleOpenCart = useCallback(() => setCartOpen(true), []);
  const handleCloseCart = useCallback(() => setCartOpen(false), []);
  const handleShowWaiter = useCallback(() => setWaiterOpen(true), []);
  const handleCloseWaiter = useCallback(() => setWaiterOpen(false), []);

  const handleQuickAdd = useCallback(
    (product: Product) => {
      addItem(product.id, 1, []);
      notify(`${product.name} adicionado ao pedido`);
    },
    [addItem, notify],
  );

  const handleDetailAdd = useCallback(
    (product: Product, quantity: number, addOnIds: string[]) => {
      addItem(product.id, quantity, addOnIds);
      setDetailProduct(null);
      notify(`${quantity}x ${product.name} adicionado ao pedido`);
    },
    [addItem, notify],
  );

  const handleSelectCategory = useCallback((id: string) => {
    setCategoryId(id);
    setCartOpen(false);
  }, []);

  const handleResetCategory = useCallback(() => setCategoryId('todos'), []);

  const overlayOpen = cartOpen || waiterOpen || detailProduct !== null;

  return (
    <div className="app">
      <div className="stage">
        <ProductFeed
          key={categoryId}
          products={products}
          categoryLabel={categoryLabel}
          disabled={overlayOpen}
          onDetails={handleOpenDetails}
          onQuickAdd={handleQuickAdd}
          onResetCategory={handleResetCategory}
        />

        <TopBar
          categories={categories}
          activeCategoryId={categoryId}
          onSelectCategory={handleSelectCategory}
          itemCount={itemCount}
          total={total}
          onOpenCart={handleOpenCart}
        />

        <CartDrawer
          open={cartOpen}
          onClose={handleCloseCart}
          onShowWaiter={handleShowWaiter}
        />

        <WaiterView open={waiterOpen} onClose={handleCloseWaiter} />

        <ProductDetails
          product={detailProduct}
          onClose={handleCloseDetails}
          onAdd={handleDetailAdd}
        />

        <div className="toast-region" role="status" aria-live="polite">
          {toast && (
            <div className="toast" key={toast.id}>
              {toast.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
