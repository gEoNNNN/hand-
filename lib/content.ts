import type { CategoryId } from "./products";

export interface CategoryCard {
  id: Exclude<CategoryId, "toate">;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export const CATEGORY_CARDS: CategoryCard[] = [
  {
    id: "camasi",
    number: "01",
    title: "Cămăși cu altiță",
    subtitle: "Altița — locul cel mai aproape de cer",
    image: "/images/product-viorica.jpg",
    imageAlt: "Model purtând o cămașă cu altiță alb-albăstruie și catrință roșie.",
    imagePosition: "center 22%",
  },
  {
    id: "rochii",
    number: "02",
    title: "Rochii & ansambluri",
    subtitle: "Piese de sărbătoare, croite pentru azi",
    image: "/images/editorial-camp.jpg",
    imageAlt: "Femeie într-o rochie albă cu broderie, privită din spate, într-un câmp de grâu.",
    imagePosition: "center 32%",
  },
  {
    id: "podoabe",
    number: "03",
    title: "Podoabe & accesorii",
    subtitle: "Mărgele, cercei și mici talismane",
    image: "/images/product-salba.jpg",
    imageAlt: "Colier lucrat manual cu mărgele negre și pietre roșii, așezat pe un platou de piatră.",
    imagePosition: "center 55%",
  },
  {
    id: "tesaturi",
    number: "04",
    title: "Țesături & cadouri",
    subtitle: "Brâie lucrate la război și daruri cu sens",
    image: "/images/category-tesaturi.jpg",
    imageAlt: "Mâini care țes la război fire colorate în nuanțe de galben și albastru.",
    imagePosition: "center 50%",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  city: string;
  product: string;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Am purtat cămașa cu altiță la cununia civilă și la botezul finului. Nu m-am simțit niciodată mai aproape de bunica mea. Broderia este de o finețe greu de descris în cuvinte.",
    name: "Elena Rusu",
    city: "Chișinău",
    product: "o cămașă cu altiță",
    initials: "ER",
  },
  {
    quote:
      "Se vede că fiecare fir a fost ales cu drag. Am primit comanda în trei zile, într-o cutie superbă, cu o felicitare scrisă de mână. Rochia albă cu broderii roșii a fost vedeta serii.",
    name: "Ioana Munteanu",
    city: "Iași",
    product: "rochia albă cu broderii roșii",
    initials: "IM",
  },
  {
    quote:
      "Mi-am luat salba și cerceii pentru o ocazie specială, dar acum îi port aproape în fiecare zi. Sunt exact ca în poze — poate chiar mai frumoși.",
    name: "Andreea Popescu",
    city: "Londra",
    product: "salba și cerceii",
    initials: "AP",
  },
  {
    quote:
      "Am comandat un compleu festiv pentru fiica mea. I-a venit perfect și a plâns când a citit felicitarea. Mulțumesc pentru grija cu care ați făcut totul!",
    name: "Tatiana Cebotari",
    city: "Bălți",
    product: "un compleu festiv",
    initials: "TC",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  text: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Alegem firul",
    text: "In, bumbac și mătase din fibre naturale, vopsite în tonuri calde de toamnă. Fiecare fir este ales pentru a ține bine la purtare și la spălare.",
  },
  {
    number: "02",
    title: "Cusem cu mâna",
    text: "Altița, încrețul și râurile — cusute după tipare vechi, cu răbdare, de meșterițe din satele Moldovei. O cămașă cere peste 40 de ore de lucru manual.",
  },
  {
    number: "03",
    title: "Împachetăm cu grijă",
    text: "Piesa ajunge la tine într-o cutie din hârtie reciclată, însoțită de povestea simbolurilor brodate și de o felicitare scrisă de mână. Livrăm în 2–4 zile.",
  },
];

export const GALLERY_ITEMS: { image: string; alt: string; position: string }[] = [
  {
    image: "/images/editorial-toamna.jpg",
    alt: "Model cu cunună de flori roșii și cămașă cu altiță, așezată pe o buturugă toamna.",
    position: "center 25%",
  },
  {
    image: "/images/product-bujor.jpg",
    alt: "Ansamblu tradițional cu cămașă albă și fustă roșie, într-o vie toamna.",
    position: "center 25%",
  },
  {
    image: "/images/craft-yarns.jpg",
    alt: "Fire colorate de lână și bumbac pe războiul de țesut.",
    position: "center 50%",
  },
  {
    image: "/images/product-codru.jpg",
    alt: "Rochiile lejere din in cu broderie, purtate într-o livadă.",
    position: "center 28%",
  },
  {
    image: "/images/editorial-camp.jpg",
    alt: "Rochie albă cu broderie, în mijlocul unui câmp de grâu, la apus.",
    position: "center 35%",
  },
  {
    image: "/images/heritage-candle.jpg",
    alt: "Interior tradițional cu covoare țesute și lumânare, într-o seară de iarnă.",
    position: "center 40%",
  },
];

export type InfoKey =
  | "livrare"
  | "retur"
  | "ghid"
  | "comanda"
  | "confidentialitate"
  | "termeni"
  | "intrebari";

export interface InfoPage {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

export const INFO_PAGES: Record<InfoKey, InfoPage> = {
  livrare: {
    eyebrow: "Informații utile",
    title: "Livrare și retur",
    intro:
      "Fiecare piesă este verificată, împachetată manual și trimisă cu drag din atelierul nostru din Chișinău.",
    sections: [
      {
        heading: "Termene de livrare",
        body: "În Republica Moldova: 2–4 zile lucrătoare. România: 3–5 zile lucrătoare. Uniunea Europeană: 4–7 zile lucrătoare. Restul lumii: 7–14 zile lucrătoare. Piesele din edițiile limitate sau personalizate pot necesita 3–5 zile suplimentare de pregătire.",
      },
      {
        heading: "Costuri de transport",
        body: "Transportul este gratuit pentru comenzile de peste 1.500 MDL. Sub această valoare, livrarea în Moldova costă 90 MDL, în România 180 MDL, iar în restul Europei 250 MDL. Taxele vamale pentru livrările internaționale sunt suportate de client.",
      },
      {
        heading: "Retur și schimb",
        body: "Ai la dispoziție 14 zile calendaristice de la primirea coletului pentru a solicita returul sau schimbul. Piesa trebuie să fie nepurtată, cu etichetele atașate și în ambalajul original. Scrie-ne la salut@dincasamare.md și îți trimitem eticheta de retur.",
      },
      {
        heading: "Piese personalizate",
        body: "Cămășile cu broderie personalizată, completările pe măsură și cardurile cadou folosite nu pot fi returnate. Pentru orice nelămurire înainte de comandă, suntem la un e-mail distanță.",
      },
    ],
  },
  retur: {
    eyebrow: "Informații utile",
    title: "Retur în 14 zile",
    intro:
      "Vrem să porți piesa cu drag. Dacă nu este exact ce ți-ai dorit, o rezolvăm simplu și fără nervi.",
    sections: [
      {
        heading: "Cum inițiezi returul",
        body: "Trimite un e-mail la salut@dincasamare.md cu numărul comenzii și motivul returului. În maximum 24 de ore primești instrucțiunile și eticheta de expediere.",
      },
      {
        heading: "Condiții",
        body: "Piesa trebuie să fie în stare nouă, nepurtată și spălată, cu etichetele atașate, însoțită de ambalajul original. Returul se face în 14 zile calendaristice de la primirea coletului.",
      },
      {
        heading: "Rambursare",
        body: "După ce primim și verificăm piesa, rambursăm suma pe aceeași metodă de plată în 3–5 zile lucrătoare. Costul transportului de retur este suportat de client, cu excepția cazurilor în care piesa a sosit cu un defect.",
      },
    ],
  },
  ghid: {
    eyebrow: "Informații utile",
    title: "Ghidul mărimilor",
    intro:
      "Cămășile și rochiile noastre au o croială lejeră, gândită să cadă frumos. Măsoară-te peste hainele pe care le porți de obicei și alege mărimea obișnuită.",
    sections: [
      {
        heading: "Cămăși cu altiță și compleuri",
        body: "XS — bust 82–86 cm, talie 64–68 cm, șold 88–92 cm. S — bust 86–90 cm, talie 68–72 cm, șold 92–96 cm. M — bust 90–96 cm, talie 72–78 cm, șold 96–102 cm. L — bust 96–102 cm, talie 78–84 cm, șold 102–108 cm. XL — bust 102–110 cm, talie 84–92 cm, șold 108–116 cm. Lungimea cămășii este de aproximativ 64–68 cm, în funcție de mărime.",
      },
      {
        heading: "Rochii și ansambluri",
        body: "Rochiile și ansamblurile noastre urmează aceeași grilă de mărimi. Modelele cu croială dreaptă, mai apropiate de corp, se aleg în mărimea obișnuită, în timp ce modelele mai largi, cu talie elastică, lasă mai multă libertate de mișcare. Dacă ești între două mărimi, alege mărimea mai mare pentru croiala dreaptă.",
      },
      {
        heading: "Podoabe, brâie și carduri cadou",
        body: "Podoabele și brâurile au mărime unică. Salbele au lungime reglabilă de 42–48 cm, cerceii aproximativ 4,5 cm, iar brâurile 180 × 4 cm. Cardurile cadou vor fi disponibile în trei valori: 300, 500 și 1.000 MDL.",
      },
      {
        heading: "Nu ești sigură?",
        body: "Scrie-ne la salut@dincasamare.md cu înălțimea și măsurile tale, iar noi îți recomandăm mărimea potrivită în aceeași zi.",
      },
    ],
  },
  comanda: {
    eyebrow: "Serviciu la comandă",
    title: "Comandă personalizată",
    intro:
      "Vrei o cămașă cu altiță într-o altă nuanță, o lungime diferită sau un motiv care are o semnificație pentru familia ta? Lucrăm piese pe măsură, împreună cu meșterițele noastre.",
    sections: [
      {
        heading: "Cum funcționează",
        body: "Scrie-ne la salut@dincasamare.md cu ideea ta, ocazia și data la care ai nevoie de piesă. Îți răspundem în 24 de ore cu o propunere de croială, nuanțe și motive, împreună cu un deviz.",
      },
      {
        heading: "Termene și prețuri",
        body: "O cămașă personalizată durează între 4 și 6 săptămâni de la confirmarea comenzii și a avansului de 50%. Prețul pornește de la 3.200 MDL, în funcție de complexitatea broderiei.",
      },
      {
        heading: "Este o piesă unică",
        body: "Fiecare comandă personalizată este realizată special pentru tine și nu poate fi returnată. Înainte de expediere, primești fotografii ale piesei finite pentru aprobare.",
      },
    ],
  },
  confidentialitate: {
    eyebrow: "Informații legale",
    title: "Politica de confidențialitate",
    intro:
      "Respectăm datele tale la fel cum respectăm meșteșugul: cu grijă și fără grabă. Mai jos găsești, pe scurt, ce colectăm și de ce.",
    sections: [
      {
        heading: "Ce date colectăm",
        body: "Numele, adresa de e-mail, numărul de telefon și adresa de livrare, atunci când plasezi o comandă sau te abonezi la newsletter. Datele cardului bancar sunt procesate direct de către furnizorul de plăți și nu ajung niciodată la noi.",
      },
      {
        heading: "Cum folosim datele",
        body: "Folosim datele exclusiv pentru a procesa comenzile, a livra piesele, a răspunde solicitărilor și, dacă ți-ai dat acordul, pentru a-ți trimite noutăți despre colecții. Nu vindem și nu închiriem datele tale către terți.",
      },
      {
        heading: "Cookie-uri și drepturile tale",
        body: "Site-ul folosește doar cookie-uri esențiale pentru funcționarea coșului și a preferințelor. Îți poți exercita oricând drepturile de acces, rectificare sau ștergere scriind la salut@dincasamare.md.",
      },
    ],
  },
  termeni: {
    eyebrow: "Informații legale",
    title: "Termeni și condiții",
    intro:
      "Prin utilizarea acestui site și plasarea unei comenzi, accepți termenii de mai jos. Îi scriem pe limba oamenilor, ca să fie limpede pentru toată lumea.",
    sections: [
      {
        heading: "Comenzi și prețuri",
        body: "Toate prețurile sunt afișate în MDL și includ TVA. Comanda este considerată confirmată după ce primești e-mailul nostru de confirmare. Ne rezervăm dreptul de a anula o comandă în cazul în care piesa nu mai este disponibilă, cu rambursarea integrală a sumei.",
      },
      {
        heading: "Plată și livrare",
        body: "Acceptăm plata online cu cardul, transfer bancar și plata la livrare în Republica Moldova. Termenele de livrare sunt orientative și pot varia în perioadele de sărbători. Proprietatea asupra pieselor trece la tine în momentul primirii coletului.",
      },
      {
        heading: "Proprietate intelectuală",
        body: "Modelele, broderiile, fotografiile și textele de pe acest site aparțin brandului Din Casa Mare și nu pot fi reproduse fără acord scris. Piesele sunt create manual, astfel încât mici variații de nuanță sau cusătură sunt firești și fac parte din caracterul lor unic.",
      },
    ],
  },
  intrebari: {
    eyebrow: "Informații utile",
    title: "Întrebări frecvente",
    intro:
      "Răspunsuri scurte la întrebările pe care le primim cel mai des. Dacă nu găsești ce cauți, scrie-ne la salut@dincasamare.md.",
    sections: [
      {
        heading: "Cât durează până primesc comanda?",
        body: "Comenzile din stoc se pregătesc în 1–2 zile lucrătoare și ajung în 2–4 zile în Moldova, 3–5 zile în România și 4–7 zile în restul UE. Piesele din edițiile limitate pot necesita până la 3 zile suplimentare.",
      },
      {
        heading: "Cum aleg mărimea potrivită?",
        body: "Consultă secțiunea „Ghidul mărimilor” sau scrie-ne măsurile tale (bust, talie, șold, înălțime) și îți recomandăm mărimea potrivită. Cămășile noastre au o croială lejeră, așa că de obicei se potrivește mărimea obișnuită.",
      },
      {
        heading: "Pot returna o piesă?",
        body: "Da, ai 14 zile calendaristice de la primire pentru retur sau schimb, cu condiția ca piesa să fie nepurtată și cu etichetele atașate. Piesele personalizate și cardurile cadou folosite nu pot fi returnate.",
      },
      {
        heading: "Cum se îngrijesc cămășile cu altiță?",
        body: "Recomandăm spălarea delicată la 30°C, pe dos, cu detergent lichid neutru, fără înălbitor. Uscarea se face întins pe orizontală, la umbră, iar călcarea pe dos, cu abur, fără a apăsa direct broderia.",
      },
      {
        heading: "Trimiteți în afara Moldovei?",
        body: "Da, livrăm în toată lumea. Transportul este gratuit la comenzi de peste 1.500 MDL. Taxele vamale și impozitele locale pentru livrările din afara UE sunt în responsabilitatea clientului.",
      },
    ],
  },
};
