export type CategoryId = "toate" | "camasi" | "rochii" | "podoabe" | "tesaturi";
export type ProductCategory = Exclude<CategoryId, "toate">;

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  description: string;
  details: string[];
  sizes: string[];
  sizeLabel: string;
  /** Prețuri diferite pentru anumite variante (ex. valoarea cardului cadou). */
  sizePrices?: Record<string, number>;
  rating: number;
  reviews: number;
  stockNote?: string;
}

export const CATEGORIES: { id: CategoryId; label: string; navLabel: string }[] = [
  { id: "toate", label: "Toate", navLabel: "Toate piesele" },
  { id: "camasi", label: "Cămăși cu altiță", navLabel: "Cămăși cu altiță" },
  { id: "rochii", label: "Rochii & ansambluri", navLabel: "Rochii & ansambluri" },
  { id: "podoabe", label: "Podoabe", navLabel: "Podoabe" },
  { id: "tesaturi", label: "Țesături & cadouri", navLabel: "Țesături & cadouri" },
];

/**
 * Catalogul este intenționat gol pentru moment: magazinul afișează carduri
 * placeholder cu imaginea goală de produs și cu câmpurile „Preț —” / „Denumire —”.
 *
 * Când vor fi gata produsele reale, completează acest array (după modelul `Product`),
 * iar pagina va afișa automat catalogul complet: filtre, quick view, coș, căutare și favorite.
 */
export const PRODUCTS: Product[] = [];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getCategoryLabel(id: CategoryId): string {
  return CATEGORIES.find((category) => category.id === id)?.label ?? "Toate";
}

export function formatPrice(value: number): string {
  return `${Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} MDL`;
}

export function getUnitPrice(product: Product, size: string): number {
  return product.sizePrices?.[size] ?? product.price;
}

export function getDiscountPercent(product: Product): number | null {
  if (!product.oldPrice) return null;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

export function countProducts(category: CategoryId): number {
  return category === "toate"
    ? PRODUCTS.length
    : PRODUCTS.filter((product) => product.category === category).length;
}

export function getBadgeClass(badge?: string): string {
  if (!badge) return "";
  if (badge === "Bestseller") return "productBadge--wine";
  if (badge === "Nou") return "productBadge--paper";
  if (badge === "Ediție limitată") return "productBadge--ink";
  return "productBadge--gold";
}
