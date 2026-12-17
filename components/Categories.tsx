"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useStore } from "./StoreProvider";
import { CATEGORY_CARDS } from "@/lib/content";
import { countProducts } from "@/lib/products";

export default function Categories() {
  const { goToCategory } = useStore();

  return (
    <section className="section categoriesSection" aria-labelledby="categories-title">
      <div className="container">
        <div className="sectionHead categoriesHead">
          <div>
            <p className="eyebrow">Colecțiile noastre</p>
            <h2 id="categories-title" className="sectionTitle">
              Alege-ți <em>portul.</em>
            </h2>
          </div>
          <p className="sectionLead categoriesLead">
            Patru direcții, aceeași rădăcină: de la cămășile cu altiță, cusute pe umăr, până la
            podoabele care însoțesc fiecare sărbătoare.
          </p>
        </div>

        <div className="categoryGrid">
          {CATEGORY_CARDS.map((card) => {
            const count = countProducts(card.id);
            return (
              <button
                key={card.id}
                type="button"
                className="categoryCard"
                onClick={() => goToCategory(card.id)}
              >
                <span className="categoryMedia">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw"
                    className="categoryImage"
                    style={{ objectPosition: card.imagePosition }}
                  />
                  <span className="categoryCount" aria-hidden="true">
                    {count > 0
                      ? `${String(count).padStart(2, "0")} ${count === 1 ? "piesă" : "piese"}`
                      : "În curând"}
                  </span>
                  <span className="categoryHover" aria-hidden="true">
                    <span>Descoperă</span>
                    <ArrowRight size={15} strokeWidth={1.8} />
                  </span>
                </span>

                <span className="categoryBody">
                  <span className="categoryNumber" aria-hidden="true">
                    {card.number}
                  </span>
                  <span className="categoryText">
                    <span className="categoryTitle">{card.title}</span>
                    <span className="categorySub">{card.subtitle}</span>
                    <span className="sr-only"> — descoperă colecția</span>
                  </span>
                  <span className="categoryArrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={1.7} />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
