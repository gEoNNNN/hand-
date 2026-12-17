"use client";

import { ArrowUp, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";
import { FBLink, IGLink } from "./FooterSocials";
import { useStore } from "./StoreProvider";
import type { CategoryId } from "@/lib/products";

const COLLECTION_LINKS: { label: string; category: CategoryId }[] = [
  { label: "Cămăși cu altiță", category: "camasi" },
  { label: "Rochii & ansambluri", category: "rochii" },
  { label: "Podoabe & accesorii", category: "podoabe" },
  { label: "Țesături & cadouri", category: "tesaturi" },
  { label: "Toate piesele", category: "toate" },
];

export default function Footer() {
  const { goToCategory, openInfo } = useStore();

  return (
    <footer className="siteFooter">
      <div className="container footerTop">
        <div className="footerBrand">
          <Logo variant="light" size="lg" />
          <p className="footerTagline">
            Cămăși cu altiță, rochii și podoabe lucrate manual în Moldova. Fir cu fir, ducem
            tradiția mai departe — pentru femeile de azi.
          </p>
          <div className="footerSocials">
            <IGLink />
            <FBLink />
            <a
              href="mailto:salut@dincasamare.md"
              className="socialButton"
              aria-label="Trimite-ne un e-mail"
            >
              <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
          <address className="footerContact">
            <p>
              <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
              Chișinău, Republica Moldova
            </p>
            <p>
              <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
              <a href="mailto:salut@dincasamare.md">salut@dincasamare.md</a>
            </p>
            <p className="footerHours">Luni – Vineri · 10:00 – 18:00</p>
          </address>
        </div>

        <nav className="footerNav" aria-label="Navigare în subsol">
          <div className="footerCol">
            <h3>Colecție</h3>
            <ul>
              {COLLECTION_LINKS.map((link) => (
                <li key={link.category}>
                  <button type="button" onClick={() => goToCategory(link.category)}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footerCol">
            <h3>Descoperă</h3>
            <ul>
              <li>
                <a href="#editie">Ediția „Măriuca”</a>
              </li>
              <li>
                <a href="#poveste">Povestea noastră</a>
              </li>
              <li>
                <a href="#proces">Cum lucrăm</a>
              </li>
              <li>
                <button type="button" onClick={() => openInfo("comanda")}>
                  Comandă personalizată
                </button>
              </li>
              <li>
                <a href="#newsletter">Newsletter</a>
              </li>
            </ul>
          </div>

          <div className="footerCol">
            <h3>Informații</h3>
            <ul>
              <li>
                <button type="button" onClick={() => openInfo("livrare")}>
                  Livrare și retur
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openInfo("ghid")}>
                  Ghidul mărimilor
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openInfo("intrebari")}>
                  Întrebări frecvente
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openInfo("confidentialitate")}>
                  Confidențialitate
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openInfo("termeni")}>
                  Termeni și condiții
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="container footerMeta">
        <p>© 2026 Din Casa Mare. Toate drepturile rezervate.</p>
        <ul className="paymentBadges" aria-label="Metode de plată acceptate">
          <li>Visa</li>
          <li>Mastercard</li>
          <li>Apple Pay</li>
          <li>Google Pay</li>
          <li>Plata la livrare</li>
        </ul>
        <p className="footerCurrency">Prețuri în MDL · TVA inclus</p>
      </div>

      <a className="backToTop" href="#top">
        Înapoi sus
        <ArrowUp size={15} strokeWidth={1.7} aria-hidden="true" />
      </a>

      <div className="footerGiant" aria-hidden="true">
        <span>DIN CASA MARE</span>
      </div>
    </footer>
  );
}
