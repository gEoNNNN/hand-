"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  PRODUCTS,
  getProduct,
  getUnitPrice,
  type CategoryId,
  type Product,
} from "@/lib/products";
import { INFO_PAGES, type InfoKey } from "@/lib/content";

export interface CartItem {
  key: string;
  productId: string;
  size: string;
  qty: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  action?: "cart" | "wishlist";
}

type SidePanel = "cart" | "wishlist" | null;

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  categoryFilter: CategoryId;
  sidePanel: SidePanel;
  searchOpen: boolean;
  menuOpen: boolean;
  quickViewProduct: Product | null;
  infoKey: InfoKey | null;
  toast: ToastMessage | null;
  freeShippingThreshold: number;

  notify: (message: string, action?: "cart" | "wishlist") => void;
  addToCart: (productId: string, size: string, qty?: number) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;

  selectCategory: (category: CategoryId) => void;
  goToCategory: (category: CategoryId) => void;

  openCart: () => void;
  openWishlist: () => void;
  openSearch: () => void;
  openMenu: () => void;
  openQuickView: (productId: string) => void;
  openInfo: (key: InfoKey) => void;

  closeSidePanel: () => void;
  closeSearch: () => void;
  closeMenu: () => void;
  closeQuickView: () => void;
  closeInfo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "dincasamare.cart.v1";
const WISHLIST_STORAGE_KEY = "dincasamare.wishlist.v1";
const FREE_SHIPPING_THRESHOLD = 1500;
const MAX_QTY_PER_ITEM = 10;

function sanitizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const cleaned: CartItem[] = [];

  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Partial<CartItem>;
    if (typeof item.productId !== "string" || typeof item.size !== "string") continue;
    const product = getProduct(item.productId);
    if (!product || !product.sizes.includes(item.size)) continue;
    const key = `${item.productId}::${item.size}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const qty = Math.min(
      MAX_QTY_PER_ITEM,
      Math.max(1, Number.isFinite(Number(item.qty)) ? Math.floor(Number(item.qty)) : 1)
    );
    cleaned.push({ key, productId: item.productId, size: item.size, qty });
  }

  return cleaned;
}

function sanitizeWishlist(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const validIds = new Set(PRODUCTS.map((product) => product.id));
  return Array.from(new Set(value.filter((id): id is string => typeof id === "string" && validIds.has(id))));
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<CategoryId>("toate");
  const [sidePanel, setSidePanel] = useState<SidePanel>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [infoKey, setInfoKey] = useState<InfoKey | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimer = useRef<number | null>(null);
  const scrollTimer = useRef<number | null>(null);

  // Încărcăm coșul și favoritele din localStorage după hidratare.
  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      const storedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (storedCart) setCart(sanitizeCart(JSON.parse(storedCart)));
      if (storedWishlist) setWishlist(sanitizeWishlist(JSON.parse(storedWishlist)));
    } catch {
      // Dacă datele locale sunt corupte, pornim cu un coș gol.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Stocarea poate fi indisponibilă în modul privat; coșul rămâne funcțional în memorie.
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignorăm erorile de stocare
    }
  }, [wishlist, hydrated]);

  // Blocăm scroll-ul paginii în timp ce un overlay este deschis.
  const hasOpenOverlay =
    sidePanel !== null || searchOpen || menuOpen || quickViewId !== null || infoKey !== null;

  useEffect(() => {
    if (!hasOpenOverlay) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [hasOpenOverlay]);

  // Curățăm timerele la demontare.
  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
    };
  }, []);

  const notify = useCallback((message: string, action?: "cart" | "wishlist") => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, action });
    toastTimer.current = window.setTimeout(() => setToast(null), 4200);
  }, []);

  const addToCart = useCallback(
    (productId: string, size: string, qty = 1) => {
      const product = getProduct(productId);
      if (!product || !product.sizes.includes(size)) return;

      const key = `${productId}::${size}`;
      const existing = cart.find((item) => item.key === key);
      const amount = Math.max(1, qty);

      if (existing) {
        setCart((previous) =>
          previous.map((item) =>
            item.key === key
              ? { ...item, qty: Math.min(MAX_QTY_PER_ITEM, item.qty + amount) }
              : item
          )
        );
      } else {
        setCart((previous) => [
          ...previous,
          { key, productId, size, qty: Math.min(MAX_QTY_PER_ITEM, amount) },
        ]);
      }

      notify(
        existing
          ? `Cantitate actualizată: ${product.name}`
          : `Adăugat în coș: ${product.name}`,
        "cart"
      );
    },
    [cart, notify]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((previous) =>
      previous.map((item) =>
        item.key === key
          ? { ...item, qty: Math.min(MAX_QTY_PER_ITEM, Math.max(1, item.qty + delta)) }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((previous) => previous.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProduct(productId);
      if (!product) return;
      const exists = wishlist.includes(productId);
      setWishlist(exists ? wishlist.filter((id) => id !== productId) : [...wishlist, productId]);
      notify(
        exists
          ? `Scos din favorite: ${product.name}`
          : `Adăugat la favorite: ${product.name}`,
        exists ? undefined : "wishlist"
      );
    },
    [wishlist, notify]
  );

  const selectCategory = useCallback((category: CategoryId) => {
    setCategoryFilter(category);
  }, []);

  const closeEverything = useCallback(() => {
    setSidePanel(null);
    setSearchOpen(false);
    setMenuOpen(false);
    setQuickViewId(null);
    setInfoKey(null);
  }, []);

  const goToCategory = useCallback(
    (category: CategoryId) => {
      setCategoryFilter(category);
      closeEverything();
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(() => {
        const target = document.getElementById("colectie");
        if (!target) return;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }, 90);
    },
    [closeEverything]
  );

  const openCart = useCallback(() => {
    closeEverything();
    setToast(null);
    setSidePanel("cart");
  }, [closeEverything]);

  const openWishlist = useCallback(() => {
    closeEverything();
    setToast(null);
    setSidePanel("wishlist");
  }, [closeEverything]);

  const openSearch = useCallback(() => {
    closeEverything();
    setSearchOpen(true);
  }, [closeEverything]);

  const openMenu = useCallback(() => {
    closeEverything();
    setMenuOpen(true);
  }, [closeEverything]);

  const openQuickView = useCallback((productId: string) => {
    if (!getProduct(productId)) return;
    setSidePanel(null);
    setSearchOpen(false);
    setMenuOpen(false);
    setInfoKey(null);
    setQuickViewId(productId);
  }, []);

  const openInfo = useCallback((key: InfoKey) => {
    if (!INFO_PAGES[key]) return;
    setSidePanel(null);
    setSearchOpen(false);
    setMenuOpen(false);
    setQuickViewId(null);
    setInfoKey(key);
  }, []);

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.qty, 0), [cart]);

  const subtotal = useMemo(
    () =>
      cart.reduce((total, item) => {
        const product = getProduct(item.productId);
        if (!product) return total;
        return total + getUnitPrice(product, item.size) * item.qty;
      }, 0),
    [cart]
  );

  const quickViewProduct = useMemo(
    () => (quickViewId ? getProduct(quickViewId) ?? null : null),
    [quickViewId]
  );

  const value: StoreContextValue = {
    cart,
    wishlist,
    cartCount,
    subtotal,
    categoryFilter,
    sidePanel,
    searchOpen,
    menuOpen,
    quickViewProduct,
    infoKey,
    toast,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    notify,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    selectCategory,
    goToCategory,
    openCart,
    openWishlist,
    openSearch,
    openMenu,
    openQuickView,
    openInfo,
    closeSidePanel: () => setSidePanel(null),
    closeSearch: () => setSearchOpen(false),
    closeMenu: () => setMenuOpen(false),
    closeQuickView: () => setQuickViewId(null),
    closeInfo: () => setInfoKey(null),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore trebuie folosit în interiorul StoreProvider.");
  }
  return context;
}
