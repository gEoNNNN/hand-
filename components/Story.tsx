import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/content";

export default function Story() {
  return (
    <section id="poveste" className="section storySection" aria-labelledby="story-title">
      <div className="container">
        <div className="storyGrid">
          <div className="storyVisual">
            <div className="storyMainMedia">
              <Image
                src="/images/story-hands.jpg"
                alt="Mâini de meșteriță care brodează cu fir roșu un motiv tradițional pe in natural, într-un gherghef de lemn."
                fill
                sizes="(max-width: 960px) 100vw, 52vw"
                className="storyMainImage"
                style={{ objectPosition: "center 52%" }}
              />
            </div>
            <div className="storyInsetMedia">
              <Image
                src="/images/editorial-toamna.jpg"
                alt="Model purtând cămașă cu altiță și cunună de flori roșii, așezată pe o buturugă toamna."
                fill
                sizes="(max-width: 960px) 34vw, 220px"
                style={{ objectPosition: "center 24%" }}
              />
            </div>
            <div className="storyBadge" aria-hidden="true">
              <strong>40+</strong>
              <span>ore de lucru manual</span>
            </div>
          </div>

          <div className="storyCopy">
            <p className="eyebrow">Povestea noastră</p>
            <h2 id="story-title" className="sectionTitle storyTitle">
              Din fir, din dor, <em>din Moldova.</em>
            </h2>
            <p className="storyLead">
              Din Casa Mare s-a născut dintr-o cutie de lemn cu fire de mătase, uitată pe un dulap în casa
              bunicii. Acolo am descoperit prima altiță — bucata de pânză brodată care se așază pe
              umăr, cel mai aproape de cer, și care spune, fără cuvinte, cine ești.
            </p>
            <p className="storyText">
              Astăzi lucrăm cu meșterițe din satele Moldovei, care învață copiii și nepoții
              aceleași ochiuri și aceleași semne. Fiecare cămașă, fiecare salbă și fiecare brâu
              poartă semnătura ei — și o parte din povestea ta.
            </p>

            <dl className="storyStats">
              <div>
                <dt>12</dt>
                <dd>meșterițe din 5 raioane</dd>
              </div>
              <div>
                <dt>40+</dt>
                <dd>ore de broderie pentru o cămașă</dd>
              </div>
              <div>
                <dt>100%</dt>
                <dd>fire și materiale naturale</dd>
              </div>
            </dl>

            <a className="textLink" href="#proces">
              Vezi cum lucrăm
              <ArrowRight size={16} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div id="proces" className="processBlock" aria-labelledby="proces-title">
          <div className="processHead">
            <p className="eyebrow">Din altiță până la tine</p>
            <h3 id="proces-title" className="processTitle">
              Trei pași, o sută de mâini harnice.
            </h3>
          </div>
          <ol className="processGrid">
            {PROCESS_STEPS.map((step) => (
              <li className="processStep" key={step.number}>
                <span className="processNumber" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
