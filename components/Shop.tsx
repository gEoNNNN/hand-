"use client";

import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useStore } from "./StoreProvider";
import ProductCard from "./ProductCard";
import {
  CATEGORIES,
  PRODUCTS,
  countProducts,
  getCategoryLabel,
} from "@/lib/products";

const PLACEHOLDER_COUNT = 8;

function PlaceholderCard({ index }: { index: number }) {
  return (
    <article
      className="productCard placeholderCard"
      style={{ "--index": index } as CSSProperties}
      aria-label="Spațiu rezervat pentru un viitor produs: preț și denumire, momentan necompletate"
    >
      <div className="productMedia placeholderMedia">
        <Image
          src="/images/product-placeholder.svg"
          alt="Imagine provizorie cu un umeraș gol, în locul fotografiei viitorului produs."
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="productImage placeholderImage"
        />
      </div>
      <div className="productInfo placeholderInfo">
        <p className="placeholderPrice">
          <span>Preț</span>
          <span className="placeholderDash" aria-hidden="true">
            —
          </span>
        </p>
        <h3 className="placeholderTitle">
          <span>Denumire</span>
          <span className="placeholderDash" aria-hidden="true">
            —
          </span>
        </h3>
      </div>
    </article>
  );
}

function CustomOrderPromo({
  index,
  wide = false,
  onOpen,
}: {
  index: number;
  wide?: boolean;
  onOpen: () => void;
}) {
  return (
    <article
      className={`productPromo${wide ? " productPromo--wide" : ""}`}
      style={{ "--index": index } as CSSProperties}
    >
      <div className="patternOverlay patternCream" aria-hidden="true" />
      <div className="productPromoInner">
        <p className="eyebrow eyebrowLight">Făcut pentru tine</p>
        <h3 className="productPromoTitle">
          Povestea ta, cusută <em>fir cu fir.</em>
        </h3>
        <p className="productPromoText">
          Vrei o cămașă în altă nuanță sau un motiv drag ție? Lucrăm piese pe comandă,
          împreună cu meșterițele noastre, cu răbdare și fără grabă.
        </p>
        <button type="button" className="btn btnCream productPromoBtn" onClick={onOpen}>
          Comandă personalizată
          <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default function Shop() {
  const { categoryFilter, selectCategory, openInfo } = useStore();
  const tabsRef = useRef<HTMLDivElement>(null);
  const hasProducts = PRODUCTS.length > 0;

  // Pe ecrane mici, fila activă este adusă în vizor în lista horizontală de filtre.
  useEffect(() => {
    const container = tabsRef.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>(".shopTab.isActive");
    if (!active) return;
    const left =
      active.getBoundingClientRect().left -
      container.getBoundingClientRect().left +
      container.scrollLeft -
      (container.clientWidth - active.clientWidth) / 2;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? "auto" : "smooth" });
  }, [categoryFilter, hasProducts]);

  const filteredProducts = useMemo(
    () =>
      categoryFilter === "toate"
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === categoryFilter),
    [categoryFilter]
  );

  return (
    <section id="colectie" className="section shopSection" aria-labelledby="shop-title">
      <div className="container">
        <div className="sectionHead shopHead">
          <div>
            <p className="eyebrow">{hasProducts ? "Se aleg repede" : "Colecția Din Casa Mare"}</p>
            <h2 id="shop-title" className="sectionTitle">
              {hasProducts ? (
                <>
                  Piesele care se poartă <em>cu drag.</em>
                </>
              ) : (
                <>
                  Piesele care vor purta <em>povești.</em>
                </>
              )}
            </h2>
          </div>
          <div className="shopHeadAside">
            <p>
              {hasProducts
                ? "Fiecare piesă este lucrată manual, în serii mici. Când se termină un set, următorul poate fi comandat personalizat."
                : "Pregătim primele cămăși cu altiță, rochii și podoabe, lucrate manual în serii mici. Fiecare loc de aici își așteaptă fotografia și povestea."}
            </p>
            <button type="button" className="textLink" onClick={() => openInfo("comanda")}>
              Comandă personalizată
              <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>

        {hasProducts ? (
          <>
            <div className="shopToolbar">
              <div
                ref={tabsRef}
                className="shopTabs"
                role="group"
                aria-label="Filtrează piesele după colecție"
              >
                {CATEGORIES.map((category) => {
                  const active = categoryFilter === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      className={`shopTab${active ? " isActive" : ""}`}
                      aria-pressed={active}
                      onClick={() => selectCategory(category.id)}
                    >
                      {category.label}
                      <span className="shopTabCount">{countProducts(category.id)}</span>
                    </button>
                  );
                })}
              </div>
              <p className="shopResultCount" role="status" aria-live="polite">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "piesă" : "piese"} ·{" "}
                {categoryFilter === "toate"
                  ? "toată colecția"
                  : getCategoryLabel(categoryFilter)}
              </p>
            </div>

            <div className="productGrid" key={categoryFilter}>
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}

              {categoryFilter === "toate" ? (
                <CustomOrderPromo
                  index={filteredProducts.length}
                  onOpen={() => openInfo("comanda")}
                />
              ) : null}
            </div>
          </>
        ) : (
          <>
            <div className="shopComingSoon">
              <p>
                <span className="shopComingSoonDot" aria-hidden="true" />
                <span>
                  <strong>Colecția este în pregătire.</strong> Primele piese vor apărea aici în
                  curând.
                </span>
              </p>
              <a className="textLink shopComingSoonLink" href="#newsletter">
                Anunță-mă la lansare
                <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
              </a>
            </div>

            <div className="productGrid placeholderGrid">
              {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
                <PlaceholderCard key={index} index={index} />
              ))}
            </div>

            <CustomOrderPromo
              index={PLACEHOLDER_COUNT}
              wide
              onOpen={() => openInfo("comanda")}
            />
          </>
        )}
      </div>
    </section>
  );
}
