import { PRODUCTS } from "@/lib/products";

const SITE_URL = "https://dincasamare.md";

export default function StructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Din Casa Mare",
    url: SITE_URL,
    email: "salut@dincasamare.md",
    description:
      "Brand moldovenesc de cămăși cu altiță, rochii, ansambluri și podoabe tradiționale lucrate manual.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chișinău",
      addressCountry: "MD",
    },
    sameAs: ["https://www.instagram.com/", "https://www.facebook.com/"],
  };

  const data: Record<string, unknown>[] = [organization];

  if (PRODUCTS.length > 0) {
    data.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Colecția Din Casa Mare",
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: `${SITE_URL}${product.image}`,
          category: product.categoryLabel,
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: "MDL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/#colectie`,
          },
        },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
