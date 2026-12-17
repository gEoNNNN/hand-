"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { Heart, Plus } from "lucide-react";
import { useStore } from "./StoreProvider";
import {
  formatPrice,
  getBadgeClass,
  getDiscountPercent,
  type Product,
} from "@/lib/products";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { wishlist, toggleWishlist, openQuickView } = useStore();
  const isFavorite = wishlist.includes(product.id);
  const discount = getDiscountPercent(product);
  const badgeClass = getBadgeClass(product.badge);

  return (
    <article
      className="productCard"
      style={{ "--index": index } as CSSProperties}
    >
      <div className="productMedia">
        <button
          type="button"
          className="productMediaButton"
          onClick={() => openQuickView(product.id)}
          aria-label={`Vezi detaliile pentru ${product.name}`}
          tabIndex={-1}
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="productImage"
            style={{ objectPosition: product.imagePosition ?? "center" }}
          />
        </button>

        <div className="productBadges">
          {product.badge ? (
            <span className={`productBadge ${badgeClass}`}>{product.badge}</span>
          ) : null}
          {discount ? (
            <span className="productBadge productBadge--sale">-{discount}%</span>
          ) : null}
        </div>

        <button
          type="button"
          className={`wishButton${isFavorite ? " isActive" : ""}`}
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

        <button
          type="button"
          className="quickAddButton"
          onClick={() => openQuickView(product.id)}
        >
          <span className="sr-only">Alege opțiunile și adaugă </span>
          Adaugă rapid
          <span className="sr-only"> pentru {product.name} în coș</span>
          <Plus size={15} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <div className="productInfo">
        <p className="productCategory">{product.categoryLabel}</p>
        <h3 className="productName">
          <button
            type="button"
            className="productNameButton"
            onClick={() => openQuickView(product.id)}
          >
            {product.name}
          </button>
        </h3>
        <p className="productPriceRow">
          <span className="productPrice">{formatPrice(product.price)}</span>
          {product.oldPrice ? (
            <>
              <s className="productOldPrice">{formatPrice(product.oldPrice)}</s>
              <span className="sr-only">
                Preț redus față de {formatPrice(product.oldPrice)}
              </span>
            </>
          ) : null}
        </p>
      </div>
    </article>
  );
}
