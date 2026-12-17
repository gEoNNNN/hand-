"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Heart, X } from "lucide-react";
import Portal from "./Portal";
import { useStore } from "./StoreProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { formatPrice, getProduct, type Product } from "@/lib/products";

export default function WishlistDrawer() {
  const {
    sidePanel,
    closeSidePanel,
    wishlist,
    toggleWishlist,
    openQuickView,
    goToCategory,
  } = useStore();

  const active = sidePanel === "wishlist";
  const panelRef = useRef<HTMLElement>(null);

  useFocusTrap(active, panelRef, closeSidePanel);

  if (!active) return null;

  const products = wishlist
    .map((id) => getProduct(id))
    .filter((product): product is Product => Boolean(product));

  return (
    <Portal>
      <div className="overlayRoot">
        <button
          type="button"
          className="scrim"
          aria-label="Închide favoritele"
          tabIndex={-1}
          onClick={closeSidePanel}
        />

        <aside
          ref={panelRef}
          className="drawer drawerRight wishlistDrawer"
          role="dialog"
          aria-modal="true"
          aria-label="Piesele tale favorite"
          tabIndex={-1}
        >
          <header className="drawerHeader">
            <h2 className="drawerTitle">
              Favorite <span className="drawerCount">({products.length})</span>
            </h2>
            <button
              type="button"
              className="iconButton"
              data-autofocus
              aria-label="Închide favoritele"
              onClick={closeSidePanel}
            >
              <X size={22} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </header>

          {products.length === 0 ? (
            <div className="cartEmpty">
              <span className="emptyIcon" aria-hidden="true">
                <Heart size={26} strokeWidth={1.35} />
              </span>
              <h3>Nicio piesă salvată încă.</h3>
              <p>
                Apasă inima de pe orice piesă și o găsești aici, gata să o alegi mai târziu.
              </p>
              <button
                type="button"
                className="btn btnPrimary"
                onClick={() => goToCategory("toate")}
              >
                Descoperă colecția
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              <div className="cartBody wishlistBody">
                <ul className="wishItems">
                  {products.map((product) => (
                    <li className="wishItem" key={product.id}>
                      <button
                        type="button"
                        className="wishItemMedia"
                        onClick={() => openQuickView(product.id)}
                        aria-label={`Vezi ${product.name}`}
                      >
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="88px"
                          className="wishItemImage"
                          style={{ objectPosition: product.imagePosition ?? "center" }}
                        />
                      </button>

                      <div className="wishItemInfo">
                        <p className="cartItemCategory">{product.categoryLabel}</p>
                        <h3 className="wishItemName">
                          <button
                            type="button"
                            className="wishItemNameButton"
                            onClick={() => openQuickView(product.id)}
                          >
                            {product.name}
                          </button>
                        </h3>
                        <p className="wishItemPrice">{formatPrice(product.price)}</p>

                        <div className="wishItemActions">
                          <button
                            type="button"
                            className="textLink wishItemChoose"
                            onClick={() => openQuickView(product.id)}
                          >
                            Alege opțiunile
                            <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="iconButton wishItemRemove"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Scoate ${product.name} din favorite`}
                          >
                            <Heart
                              size={16}
                              strokeWidth={1.5}
                              fill="currentColor"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="wishlistFooter">
                <p>Favoritele sunt păstrate pe acest dispozitiv.</p>
              </footer>
            </>
          )}
        </aside>
      </div>
    </Portal>
  );
}
