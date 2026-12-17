"use client";

import { useRef } from "react";
import { ArrowUpRight, Heart, Search, ShoppingBag, X } from "lucide-react";
import Portal from "./Portal";
import Logo from "./Logo";
import { useStore } from "./StoreProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { CATEGORIES } from "@/lib/products";

const SHOP_LINKS = CATEGORIES.filter((category) => category.id !== "toate");

export default function MobileMenu() {
  const {
    menuOpen,
    closeMenu,
    goToCategory,
    openSearch,
    openWishlist,
    openCart,
    wishlist,
    cartCount,
  } = useStore();
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(menuOpen, panelRef, closeMenu);

  if (!menuOpen) return null;

  return (
    <Portal>
      <div className="overlayRoot">
        <button
          type="button"
          className="scrim"
          aria-label="Închide meniul"
          tabIndex={-1}
          onClick={closeMenu}
        />
        <aside
          ref={panelRef}
          className="drawer drawerLeft menuDrawer"
          role="dialog"
          aria-modal="true"
          aria-label="Meniu de navigare"
          tabIndex={-1}
        >
          <div className="drawerHeader menuHeader">
            <Logo onClick={closeMenu} />
            <button
              type="button"
              className="iconButton"
              aria-label="Închide meniul"
              data-autofocus
              onClick={closeMenu}
            >
              <X size={24} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobileNav" aria-label="Meniu mobil">
            {SHOP_LINKS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="mobileNavLink"
                onClick={() => goToCategory(item.id)}
              >
                <span className="mobileNavIndex">0{index + 1}</span>
                <span className="mobileNavText">{item.navLabel}</span>
                <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            ))}
            <a className="mobileNavLink" href="#poveste" onClick={closeMenu}>
              <span className="mobileNavIndex">05</span>
              <span className="mobileNavText">Povestea noastră</span>
              <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </nav>

          <div className="mobileMenuExtras">
            <button type="button" className="mobileExtraLink" onClick={openSearch}>
              <Search size={17} strokeWidth={1.6} aria-hidden="true" />
              Caută în magazin
            </button>
            <button type="button" className="mobileExtraLink" onClick={openWishlist}>
              <Heart size={17} strokeWidth={1.6} aria-hidden="true" />
              Favorite ({wishlist.length})
            </button>
            <button type="button" className="mobileExtraLink" onClick={openCart}>
              <ShoppingBag size={17} strokeWidth={1.6} aria-hidden="true" />
              Coșul meu ({cartCount})
            </button>
          </div>

          <div className="menuFooter">
            <p className="eyebrow">Atelierul nostru</p>
            <p>Chișinău, Republica Moldova</p>
            <a href="mailto:salut@dincasamare.md">salut@dincasamare.md</a>
            <p className="menuFooterNote">Cusut manual · Ediții limitate · Livrare în toată lumea</p>
          </div>
        </aside>
      </div>
    </Portal>
  );
}
