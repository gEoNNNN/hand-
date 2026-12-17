import Header from "./Header";
import Hero from "./Hero";
import ValueBar from "./ValueBar";
import Categories from "./Categories";
import Shop from "./Shop";
import EditorialBanner from "./EditorialBanner";
import Story from "./Story";
import Testimonials from "./Testimonials";
import Marquee from "./Marquee";
import Gallery from "./Gallery";
import Newsletter from "./Newsletter";
import Footer from "./Footer";
import MobileMenu from "./MobileMenu";
import SearchOverlay from "./SearchOverlay";
import QuickView from "./QuickView";
import CartDrawer from "./CartDrawer";
import WishlistDrawer from "./WishlistDrawer";
import InfoModal from "./InfoModal";
import Toast from "./Toast";

export default function LandingPage() {
  return (
    <div id="top" className="site">
      <a className="skipLink" href="#colectie">
        Sari la colecție
      </a>

      <Header />
      <MobileMenu />

      <main>
        <Hero />
        <ValueBar />
        <Categories />
        <Shop />
        <EditorialBanner />
        <Story />
        <Testimonials />
        <Marquee />
        <Gallery />
        <Newsletter />
      </main>

      <Footer />

      <SearchOverlay />
      <QuickView />
      <CartDrawer />
      <WishlistDrawer />
      <InfoModal />
      <Toast />
    </div>
  );
}
