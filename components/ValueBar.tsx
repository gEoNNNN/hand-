import { HandHeart, Leaf, RefreshCw, Truck } from "lucide-react";

const VALUES = [
  {
    icon: HandHeart,
    title: "Cusut manual",
    text: "de meșterițe din satele Moldovei",
  },
  {
    icon: Leaf,
    title: "Materiale naturale",
    text: "in, bumbac, mătase și lână",
  },
  {
    icon: Truck,
    title: "Transport gratuit",
    text: "la comenzi peste 1.500 MDL",
  },
  {
    icon: RefreshCw,
    title: "Retur 14 zile",
    text: "simplu, fără bătăi de cap",
  },
];

export default function ValueBar() {
  return (
    <section className="valueBar" aria-label="De ce să alegi Din Casa Mare">
      <div className="container valueGrid">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <div className="valueItem" key={title}>
            <Icon size={22} strokeWidth={1.35} aria-hidden="true" />
            <div>
              <p className="valueTitle">{title}</p>
              <p className="valueText">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
