"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, Search, Sparkles, X } from "lucide-react";
import Portal from "./Portal";
import { useStore } from "./StoreProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { PRODUCTS, formatPrice } from "@/lib/products";

const POPULAR_SEARCHES = ["cămașă", "rochie", "mărgele", "cadou"];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function SearchOverlay() {
  const { searchOpen, closeSearch, openQuickView, goToCategory } = useStore();
  const [query, setQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const hasProducts = PRODUCTS.length > 0;

  useFocusTrap(searchOpen, panelRef, closeSearch);

  useEffect(() => {
    if (searchOpen) setQuery("");
  }, [searchOpen]);

  const normalizedQuery = normalize(query.trim());

  const results = useMemo(() => {
    if (!normalizedQuery) return PRODUCTS.slice(0, 3);
    return PRODUCTS.filter((product) =>
      normalize(
        [
          product.name,
          product.categoryLabel,
          product.description,
          product.details.join(" "),
        ].join(" ")
      ).includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  if (!searchOpen) return null;

  const trimmed = query.trim();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmed || results.length === 0) return;
    openQuickView(results[0].id);
  };

  const goToNewsletter = () => {
    closeSearch();
    window.setTimeout(() => {
      const target = document.getElementById("newsletter");
      if (!target) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }, 90);
  };

  return (
    <Portal>
      <div className="overlayRoot">
        <div
          ref={panelRef}
          className="searchPanel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-title"
          tabIndex={-1}
        >
          <div className="container searchInner">
            <div className="searchTop">
              <div>
                <p className="eyebrow">Caută în colecție</p>
                <h2 id="search-title" className="searchTitle">
                  Ce cauți azi?
                </h2>
              </div>
              <button
                type="button"
                className="iconButton searchClose"
                aria-label="Închide căutarea"
                data-autofocus={hasProducts ? undefined : ""}
                onClick={closeSearch}
              >
                <X size={24} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <form className="searchForm" role="search" onSubmit={handleSubmit}>
              <Search size={26} strokeWidth={1.4} aria-hidden="true" />
              <input
                data-autofocus={hasProducts ? "" : undefined}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  hasProducts
                    ? "Caută după piesă, material sau ocazie..."
                    : "Căutarea va fi disponibilă curând."
                }
                aria-label="Caută produse"
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="search"
                disabled={!hasProducts}
              />
              {hasProducts && query ? (
                <button
                  type="button"
                  className="searchClear"
                  onClick={() => setQuery("")}
                >
                  Șterge
                </button>
              ) : null}
            </form>

            {hasProducts ? (
              <>
                <div className="searchChips">
                  <span className="searchChipsLabel">Căutări populare</span>
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      className={`searchChip${
                        normalize(trimmed) === normalize(term) ? " isActive" : ""
                      }`}
                      onClick={() => setQuery(term)}
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <div className="searchResults">
                  <div className="searchResultsHead">
                    <h3>
                      {normalizedQuery ? `Rezultate pentru „${trimmed}”` : "Sugestii pentru tine"}
                    </h3>
                    <span>
                      {normalizedQuery
                        ? `${results.length} ${results.length === 1 ? "piesă" : "piese"}`
                        : "Cele mai căutate"}
                    </span>
                  </div>

                  {results.length > 0 ? (
                    <ul className="searchResultList">
                      {results.map((product, index) => (
                        <li key={product.id} style={{ "--index": index } as CSSProperties}>
                          <button
                            type="button"
                            className="searchResult"
                            onClick={() => openQuickView(product.id)}
                          >
                            <span className="searchResultMedia">
                              <Image
                                src={product.image}
                                alt=""
                                fill
                                sizes="72px"
                                className="searchResultImage"
                                style={{ objectPosition: product.imagePosition ?? "center" }}
                              />
                            </span>
                            <span className="searchResultText">
                              <span className="searchResultCategory">{product.categoryLabel}</span>
                              <span className="searchResultName">{product.name}</span>
                              <span className="searchResultPrice">
                                {formatPrice(product.price)}
                                {product.oldPrice ? <s>{formatPrice(product.oldPrice)}</s> : null}
                              </span>
                            </span>
                            <span className="searchResultArrow" aria-hidden="true">
                              <ArrowRight size={17} strokeWidth={1.6} />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="searchEmpty">
                      <p className="searchEmptyTitle">
                        N-am găsit nicio piesă pentru „{trimmed}”.
                      </p>
                      <p>
                        Încearcă un termen mai scurt, de exemplu „cămașă”, „rochie” sau „mărgele”.
                      </p>
                      <button
                        type="button"
                        className="btn btnPrimary"
                        onClick={() => goToCategory("toate")}
                      >
                        Vezi toată colecția
                        <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                <p className="searchFootNote">
                  Apasă <kbd>Enter</kbd> pentru prima piesă · <kbd>Esc</kbd> pentru a închide
                </p>
              </>
            ) : (
              <div className="searchEmpty searchComingSoon">
                <span className="searchComingSoonMark" aria-hidden="true">
                  <Sparkles size={30} strokeWidth={1.3} />
                </span>
                <p className="searchEmptyTitle">Colecția este încă în atelier.</p>
                <p>
                  Primele cămăși cu altiță, rochii și podoabe vor apărea aici în curând.
                  Lasă-ne e-mailul și îți scriem prima dată când sunt gata.
                </p>
                <button type="button" className="btn btnPrimary" onClick={goToNewsletter}>
                  Anunță-mă la lansare
                  <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Portal>
  );
}
