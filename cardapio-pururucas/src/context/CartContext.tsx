import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getProductById } from '../data/menu';
import type { AddOn, Product } from '../types';

export interface ResolvedLine {
  key: string;
  product: Product;
  addOns: AddOn[];
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

interface StoredLine {
  productId: string;
  addOnIds: string[];
  quantity: number;
}

interface CartContextValue {
  lines: ResolvedLine[];
  itemCount: number;
  subtotal: number;
  total: number;
  tableNumber: string;
  setTableNumber: (value: string) => void;
  addItem: (productId: string, quantity?: number, addOnIds?: string[]) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const STORAGE_KEY = 'pururuca:pedido:v1';
const TABLE_STORAGE_KEY = 'pururuca:mesa:v1';
const MAX_QUANTITY = 99;
const MAX_TABLE_DIGITS = 3;

const makeKey = (productId: string, addOnIds: string[]): string =>
  `${productId}::${[...addOnIds].sort().join('|')}`;

const clampQuantity = (value: number): number =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.floor(value)));

function readStoredLines(): StoredLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.reduce<StoredLine[]>((lines, entry) => {
      if (typeof entry !== 'object' || entry === null) return lines;
      const record = entry as Record<string, unknown>;
      const productId = record.productId;
      const rawQuantity = record.quantity;
      const rawAddOnIds = record.addOnIds;

      if (typeof productId !== 'string' || !getProductById(productId)) return lines;
      if (!Array.isArray(rawAddOnIds)) return lines;

      const addOnIds = rawAddOnIds.filter((id): id is string => typeof id === 'string');
      const quantity =
        typeof rawQuantity === 'number' && Number.isFinite(rawQuantity)
          ? clampQuantity(rawQuantity)
          : 1;

      lines.push({ productId, addOnIds, quantity });
      return lines;
    }, []);
  } catch {
    return [];
  }
}

const normalizeTable = (value: string): string =>
  value.replace(/\D/g, '').slice(0, MAX_TABLE_DIGITS);

function readStoredTable(): string {
  try {
    return normalizeTable(window.localStorage.getItem(TABLE_STORAGE_KEY) ?? '');
  } catch {
    return '';
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedLines, setStoredLines] = useState<StoredLine[]>(readStoredLines);
  const [tableNumber, setTableNumberState] = useState<string>(readStoredTable);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedLines));
    } catch {
      // Armazenamento indisponível (modo privado). O carrinho segue em memória.
    }
  }, [storedLines]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TABLE_STORAGE_KEY, tableNumber);
    } catch {
      // Armazenamento indisponível (modo privado). A mesa segue em memória.
    }
  }, [tableNumber]);

  const setTableNumber = useCallback((value: string) => {
    setTableNumberState(normalizeTable(value));
  }, []);

  const lines = useMemo(
    () =>
      storedLines.reduce<ResolvedLine[]>((result, line) => {
        const product = getProductById(line.productId);
        if (!product) return result;

        const addOns = (product.addOns ?? []).filter((addOn) =>
          line.addOnIds.includes(addOn.id),
        );
        const unitPrice = addOns.reduce((sum, addOn) => sum + addOn.price, product.price);

        result.push({
          key: makeKey(product.id, addOns.map((addOn) => addOn.id)),
          product,
          addOns,
          quantity: line.quantity,
          unitPrice,
          lineTotal: unitPrice * line.quantity,
        });
        return result;
      }, []),
    [storedLines],
  );

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.quantity, 0),
    [lines],
  );
  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.lineTotal, 0),
    [lines],
  );

  const addItem = useCallback(
    (productId: string, quantity = 1, addOnIds: string[] = []) => {
      const product = getProductById(productId);
      if (!product) return;

      const validAddOns = (product.addOns ?? [])
        .filter((addOn) => addOnIds.includes(addOn.id))
        .map((addOn) => addOn.id);
      const key = makeKey(product.id, validAddOns);
      const safeQuantity = clampQuantity(quantity);

      setStoredLines((current) => {
        const existing = current.find(
          (line) => makeKey(line.productId, line.addOnIds) === key,
        );

        if (existing) {
          return current.map((line) =>
            line === existing
              ? { ...line, quantity: clampQuantity(line.quantity + safeQuantity) }
              : line,
          );
        }

        return [...current, { productId: product.id, addOnIds: validAddOns, quantity: safeQuantity }];
      });
    },
    [],
  );

  const increment = useCallback((key: string) => {
    setStoredLines((current) =>
      current.map((line) =>
        makeKey(line.productId, line.addOnIds) === key
          ? { ...line, quantity: clampQuantity(line.quantity + 1) }
          : line,
      ),
    );
  }, []);

  const decrement = useCallback((key: string) => {
    setStoredLines((current) =>
      current.map((line) =>
        makeKey(line.productId, line.addOnIds) === key
          ? { ...line, quantity: Math.max(1, line.quantity - 1) }
          : line,
      ),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setStoredLines((current) =>
      current.filter((line) => makeKey(line.productId, line.addOnIds) !== key),
    );
  }, []);

  const clear = useCallback(() => {
    setStoredLines([]);
    setTableNumberState('');
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount,
      subtotal,
      total: subtotal,
      tableNumber,
      setTableNumber,
      addItem,
      increment,
      decrement,
      remove,
      clear,
    }),
    [lines, itemCount, subtotal, tableNumber, setTableNumber, addItem, increment, decrement, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart precisa ser usado dentro de <CartProvider>.');
  }
  return context;
}
