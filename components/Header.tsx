"use client";

import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import Logo from "./Logo";
import { useStore } from "./StoreProvider";
import { CATEGORIES } from "@/lib/products";

const SHOP_LINKS = CATEGORIES.filter((category) => category.id !== "toate");
const DESKTOP_LINKS = SHOP_LINKS.filter((category) => category.id !== "tesaturi");

export default function Header() {
  const {
    cartCount,
    wishlist,
    openCart,
    openWishlist,
    openSearch,
    openMenu,
    goToCategory,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="announcement" role="note" aria-label="Anunț magazin">
        <p className="announcementDesktop">
          Transport gratuit la comenzi peste 1.500 MDL
          <span className="announcementStar" aria-hidden="true">
            ✦
          </span>
          Ediția „Măriuca” · În curând
        </p>
        <p className="announcementMobile">Transport gratuit peste 1.500 MDL</p>
      </div>

      <header className={`siteHeader${scrolled ? " isScrolled" : ""}`}>
        <div className="container headerInner">
          <button
            type="button"
            className="iconButton headerMenuButton"
            aria-label="Deschide meniul de navigare"
            onClick={openMenu}
          >
            <Menu size={23} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <Logo className="headerLogo" />

          <nav className="mainNav" aria-label="Navigare principală">
            {DESKTOP_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="navLink"
                onClick={() => goToCategory(item.id)}
              >
                {item.navLabel}
              </button>
            ))}
            <a className="navLink" href="#poveste">
              Povestea noastră
            </a>
          </nav>

          <div className="headerActions">
            <button
              type="button"
              className="iconButton headerAction headerSearchButton"
              aria-label="Caută în magazin"
              onClick={openSearch}
            >
              <Search size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="iconButton headerAction headerWishlistButton"
              aria-label={`Favorite (${wishlist.length} piese)`}
              onClick={openWishlist}
            >
              <span className="iconWrap">
                <Heart size={20} strokeWidth={1.6} aria-hidden="true" />
                {wishlist.length > 0 ? <span className="countBadge">{wishlist.length}</span> : null}
              </span>
            </button>
            <button
              type="button"
              className="iconButton headerAction cartButton"
              aria-label={`Coșul tău (${cartCount} ${cartCount === 1 ? "produs" : "produse"})`}
              onClick={openCart}
            >
              <span className="iconWrap">
                <ShoppingBag size={20} strokeWidth={1.6} aria-hidden="true" />
                {cartCount > 0 ? <span className="countBadge">{cartCount}</span> : null}
              </span>
              <span className="cartLabel">Coș</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
