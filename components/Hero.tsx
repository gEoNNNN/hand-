import Image from "next/image";
import { ArrowRight, Star, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="heroCopy">
        <div className="heroCopyInner">
          <p className="eyebrow heroEyebrow">
            <span className="eyebrowLine" aria-hidden="true" />
            Colecția de toamnă–iarnă · Ediția 2027
          </p>

          <h1 id="hero-title" className="heroTitle">
            <span className="heroLine">Firul care</span>
            <span className="heroLine">ne leagă</span>
            <span className="heroLine">
              de <em>acasă.</em>
            </span>
          </h1>

          <p className="heroLead">
            Cămăși cu altiță, rochii și podoabe lucrate manual de meșterițe din Moldova.
            Tradiția se poartă mai departe — firesc, modern, al tău.
          </p>

          <div className="heroActions">
            <a className="btn btnPrimary" href="#colectie">
              Descoperă colecția
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a className="btn btnGhost" href="#poveste">
              Povestea noastră
            </a>
          </div>

          <div className="heroProof">
            <div
              className="heroRating"
              role="img"
              aria-label="Evaluare 4,9 din 5, pe baza a peste 180 de recenzii"
            >
              <span className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={13} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <p>
                <strong>4,9</strong> din 5 · 180+ recenzii
              </p>
            </div>
            <span className="heroProofDivider" aria-hidden="true" />
            <p className="heroProofItem">
              <Truck size={16} strokeWidth={1.6} aria-hidden="true" />
              Livrare gratuită peste 1.500 MDL
            </p>
          </div>
        </div>
      </div>

      <div className="heroMedia">
        <Image
          src="/images/hero.jpg"
          alt="Tânără purtând o cămașă cu altiță alb-albăstruie, cu broderie manuală roșie și o salbă de mărgele roșii, într-o grădină de toamnă."
          fill
          preload
          sizes="(max-width: 960px) 100vw, 52vw"
          className="heroImage"
          style={{ objectPosition: "center 24%" }}
        />
        <div className="heroMediaShade" aria-hidden="true" />

        <div className="heroSeal" aria-hidden="true">
          <svg className="heroSealRing" viewBox="0 0 130 130" focusable="false">
            <defs>
              <path
                id="sealCircle"
                d="M65,65 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
              />
            </defs>
            <text>
              <textPath href="#sealCircle" startOffset="0%">
                CUSUT MANUAL · ÎN MOLDOVA · DIN 2018 ·&#160;
              </textPath>
            </text>
          </svg>
          <svg className="heroSealMark" viewBox="0 0 40 40" focusable="false">
            <path
              d="M20 3 24.3 15.7 37 20 24.3 24.3 20 37 15.7 24.3 3 20 15.7 15.7Z"
              fill="currentColor"
            />
            <path
              d="M20 11.2 22.6 17.4 28.8 20 22.6 22.6 20 28.8 17.4 22.6 11.2 20 17.4 17.4Z"
              fill="var(--paper)"
            />
            <circle cx="20" cy="20" r="2" fill="var(--gold)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
