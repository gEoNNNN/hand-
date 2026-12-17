import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function EditorialBanner() {
  return (
    <section id="editie" className="editorialBanner" aria-labelledby="editie-title">
      <div className="editorialMedia">
        <Image
          src="/images/editorial-mariuca.jpg"
          alt="Model purtând un ansamblu tradițional cu cămașă cu altiță, fustă roșie țesută și cunună de flori roșii, așezată pe o buturugă toamna."
          fill
          sizes="(max-width: 960px) 100vw, 50vw"
          className="editorialImage"
          style={{ objectPosition: "center 22%" }}
        />
        <div className="editorialMediaTag">
          <span>Ediția de toamnă</span>
          <strong>Nr. 04 / 12</strong>
        </div>
      </div>

      <div className="editorialContent">
        <div className="patternOverlay patternCream" aria-hidden="true" />
        <div className="editorialContentInner">
          <p className="eyebrow eyebrowLight">Ediția „Măriuca” · 12 piese numerotate</p>
          <h2 id="editie-title" className="editorialTitle">
            Toamna se poartă în <em>culoare.</em>
          </h2>
          <p className="editorialText">
            Un omagiu adus câmpului de la țară: azurul cerului, roșul macului și aurul frunzelor,
            cusute fir cu fir pe in și catifea. Fiecare compleu este numerotat și însoțit de
            povestea meșteriței care l-a lucrat.
          </p>

          <ul className="editorialList" aria-label="Detalii ale ediției">
            <li>Set de 3 piese</li>
            <li>Broderie manuală</li>
            <li>12 piese numerotate</li>
          </ul>

          <div className="editorialActions">
            <a className="btn btnCream" href="#newsletter">
              Anunță-mă când apare
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a className="textLink textLinkLight" href="#colectie">
              Vezi colecția
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
