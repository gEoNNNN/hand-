"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Heart,
  PackageCheck,
  RefreshCw,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import Portal from "./Portal";
import { useStore } from "./StoreProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import {
  formatPrice,
  getBadgeClass,
  getDiscountPercent,
  getUnitPrice,
} from "@/lib/products";

export default function QuickView() {
  const {
    quickViewProduct: product,
    closeQuickView,
    wishlist,
    toggleWishlist,
    addToCart,
    openInfo,
    openCart,
  } = useStore();

  const panelRef = useRef<HTMLDivElement>(null);
  const sizeGroupRef = useRef<HTMLDivElement>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const active = Boolean(product);
  const productId = product?.id;

  useFocusTrap(active, panelRef, closeQuickView);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : null);
    setSizeError(false);
    // Resetăm selecția doar când se schimbă piesa afișată.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  if (!product) return null;

  const isFavorite = wishlist.includes(product.id);
  const currentPrice = selectedSize ? getUnitPrice(product, selectedSize) : product.price;
  const showOldPrice = Boolean(product.oldPrice && !product.sizePrices);
  const discount = product.sizePrices ? null : getDiscountPercent(product);
  const badgeClass = getBadgeClass(product.badge);

  const requireSize = (): string | null => {
    if (selectedSize) return selectedSize;
    setSizeError(true);
    sizeGroupRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    return null;
  };

  const handleAdd = () => {
    const size = requireSize();
    if (!size) return;
    addToCart(product.id, size, 1);
    closeQuickView();
  };

  const handleBuyNow = () => {
    const size = requireSize();
    if (!size) return;
    addToCart(product.id, size, 1);
    closeQuickView();
    openCart();
  };

  return (
    <Portal>
      <div className="overlayRoot quickViewRoot">
        <button
          type="button"
          className="scrim"
          aria-label="Închide fereastra produsului"
          tabIndex={-1}
          onClick={closeQuickView}
        />
        <div
          ref={panelRef}
          className="quickView"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          tabIndex={-1}
        >
          <button
            type="button"
            className="iconButton quickViewClose"
            aria-label="Închide fereastra produsului"
            data-autofocus
            onClick={closeQuickView}
          >
            <X size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <div className="quickViewMedia">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 480px"
              className="quickViewImage"
              style={{ objectPosition: product.imagePosition ?? "center" }}
            />
            <div className="quickViewBadges">
              {product.badge ? (
                <span className={`productBadge ${badgeClass}`}>{product.badge}</span>
              ) : null}
              {discount ? (
                <span className="productBadge productBadge--sale">-{discount}%</span>
              ) : null}
            </div>
          </div>

          <div className="quickViewInfo">
            <div className="quickViewHead">
              <div className="quickViewHeadTop">
                <p className="eyebrow">{product.categoryLabel}</p>
                <button
                  type="button"
                  className={`wishButton quickViewWish${isFavorite ? " isActive" : ""}`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    isFavorite
                      ? `Scoate ${product.name} din favorite`
                      : `Adaugă ${product.name} la favorite`
                  }
                  aria-pressed={isFavorite}
                >
                  <Heart
                    size={18}
                    strokeWidth={1.55}
                    fill={isFavorite ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <h2 id="quickview-title" className="quickViewTitle">
                {product.name}
              </h2>

              <div
                className="quickViewRating"
                role="img"
                aria-label={`Evaluare ${product.rating.toFixed(1)} din 5, ${product.reviews} recenzii`}
              >
                <span className="stars" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
                <span>
                  {product.rating.toFixed(1)} · {product.reviews} recenzii
                </span>
              </div>
            </div>

            <div className="quickViewPriceRow">
              <span className="quickViewPrice">{formatPrice(currentPrice)}</span>
              {showOldPrice && product.oldPrice ? (
                <>
                  <s className="quickViewOldPrice">{formatPrice(product.oldPrice)}</s>
                  <span className="sr-only">
                    Preț redus față de {formatPrice(product.oldPrice)}
                  </span>
                </>
              ) : null}
              {discount ? <span className="salePill">-{discount}%</span> : null}
            </div>

            <p className="quickViewDescription">{product.description}</p>

            <div className="quickViewSizes">
              <div className="sizeHeader">
                <span className="sizeLabel">{product.sizeLabel}</span>
                {product.id === "cadou" ? (
                  <span className="sizeHint">Alege valoarea cardului</span>
                ) : (
                  <button
                    type="button"
                    className="sizeGuideLink"
                    onClick={() => {
                      closeQuickView();
                      openInfo("ghid");
                    }}
                  >
                    Ghidul mărimilor
                  </button>
                )}
              </div>

              <div
                ref={sizeGroupRef}
                className="sizeOptions"
                role="group"
                aria-label={product.sizeLabel}
              >
                {product.sizes.map((size) => {
                  const selected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      className={`sizeOption${selected ? " isSelected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {sizeError ? (
                <p className="formError sizeError" role="alert">
                  Alege o opțiune pentru a continua.
                </p>
              ) : null}
            </div>

            <div className="quickViewActions">
              <button
                type="button"
                className="btn btnPrimary quickViewAdd"
                onClick={handleAdd}
              >
                Adaugă în coș — {formatPrice(currentPrice)}
                <ShoppingBag size={17} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btnGhost quickViewBuy"
                onClick={handleBuyNow}
              >
                Cumpără acum
              </button>
            </div>

            <div className="quickViewMeta">
              <ul className="quickViewDetails">
                {product.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>

              <p className="quickViewStock">
                <PackageCheck size={16} strokeWidth={1.6} aria-hidden="true" />
                {product.stockNote ?? "În stoc"}
              </p>

              <div className="quickViewPerks">
                <span>
                  <Truck size={15} strokeWidth={1.6} aria-hidden="true" />
                  Transport gratuit peste 1.500 MDL
                </span>
                <span>
                  <RefreshCw size={15} strokeWidth={1.6} aria-hidden="true" />
                  Retur în 14 zile
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Portal>
  );
}
