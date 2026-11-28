import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import BestSellers from "../components/sections/BestSellers";
import Favourite from "../components/sections/Favourite";
import Gallery from "../components/sections/Gallery";
import Hero from "../components/sections/Hero";
import MenSection from "../components/sections/MenSection";
import WomenSection from "../components/sections/WomenSection";
import CartDrawer from "../components/ui/CartDrawer";
import CheckoutModal from "../components/ui/CheckoutModal";
import GalleryLightbox from "../components/ui/GalleryLightbox";
import QuickViewModal from "../components/ui/QuickViewModal";
import Toast from "../components/ui/Toast";
import WishlistDrawer from "../components/ui/WishlistDrawer";
import styles from "../styles/style";

const HomePage = () => (
  <div className="bg-primary w-full min-h-screen overflow-x-clip text-white">
    <Navbar />

    <main>
      <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
        <div className={`${styles.boxWidth} pb-8 sm:pb-20`}>
          <Hero />
        </div>
      </div>

      <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
        <div className={styles.boxWidth}>
          <BestSellers />
          <Favourite />
          <MenSection />
          <WomenSection />
          <Gallery />
        </div>
      </div>
    </main>

    <Footer />

    {/* Interactive Overlays */}
    <CartDrawer />
    <WishlistDrawer />
    <QuickViewModal />
    <CheckoutModal />
    <GalleryLightbox />
    <Toast />
  </div>
);

export default HomePage;
