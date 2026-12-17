import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/content";
import { InstagramIcon } from "./SocialIcons";

export default function Gallery() {
  return (
    <section className="section gallerySection" aria-labelledby="gallery-title">
      <div className="container galleryHead">
        <div>
          <p className="eyebrow">Pe urmele noastre, zi de zi</p>
          <h2 id="gallery-title" className="sectionTitle">
            Toamna aceasta, în <em>@dincasamare</em>
          </h2>
        </div>
        <a
          className="textLink galleryFollow"
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Urmărește-ne pe Instagram
          <InstagramIcon width={16} height={16} />
        </a>
      </div>

      <div className="container">
        <div className="galleryGrid">
          {GALLERY_ITEMS.map((item) => (
            <figure className="galleryItem" key={item.image + item.position}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                className="galleryImage"
                style={{ objectPosition: item.position }}
              />
              <figcaption className="galleryOverlay" aria-hidden="true">
                <InstagramIcon width={22} height={22} />
                <span>@dincasamare</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
