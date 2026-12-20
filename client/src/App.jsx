import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import "./motion.css";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import Bend from "./components/Bend";
import ScrollMotion from "./components/ScrollMotion";
import { ArrowRightIcon } from "./components/SiteIcons";
import CollectionsPage from "./pages/CollectionsPage";
import CorporateGiftingPage from "./pages/CorporateGiftingPage";
import CustomGiftsPage from "./pages/CustomGiftsPage";
import HomePage from "./pages/HomePage";
import PremiumChocolatePage from "./pages/PremiumChocolatePage";

const pageMetadata = {
  "/": ["Cakes by Jahanvi — Custom Cakes & Handmade Chocolates in Meerut", "Custom cakes, theme cakes and hand-finished chocolates made with love by Cakes by Jahanvi in Saraswati Lok, Meerut."],
  "/collections": ["Our Cakes & Chocolates | Cakes by Jahanvi", "Explore celebration cakes, theme cakes, Janmashtami specials and artisan chocolates from Cakes by Jahanvi."],
  "/custom-gifts": ["Custom Cakes | Cakes by Jahanvi", "Create a personal theme cake or celebration cake with Cakes by Jahanvi in Meerut."],
  "/premium-chocolate": ["Artisan Chocolates | Cakes by Jahanvi", "Discover hand-finished chocolates, bonbons and gifting boxes by Cakes by Jahanvi."],
  "/corporate-gifting": ["Bulk & Corporate Orders | Cakes by Jahanvi", "Order cakes and chocolates in bulk for teams, clients, events and festive gifting in Meerut."],
};

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const [title, description] = pageMetadata[pathname] || ["Page not found | Cakes by Jahanvi", "Explore cakes and chocolates from Cakes by Jahanvi."];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.querySelector("[data-bend-scroll]")?.scrollTo({ top: 0, behavior: "auto" });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <main className="not-found">
      <p className="eyebrow">A LITTLE DETOUR</p>
      <h1>This page wandered<br /><em>off for cake.</em></h1>
      <p>Let’s get you back to something sweet.</p>
      <Link className="button button-dark" to="/">Back to Cakes by Jahanvi <ArrowRightIcon /></Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Bend
        className="bend-viewport"
        direction="in"
        angle={80}
        zone={240}
        rounding={150}
        fade={0.2}
        blur={0.3}
        momentum={0.35}
        top
        bottom
        tilt={0.5}
        tumble={0.5}
        perspective={700}
        ease={240}
        smoothing={0.1}
      >
        <div className="site-shell">
          <ScrollToTop />
          <RouteMetadata />
          <ScrollMotion />
          <SiteHeader />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/custom-gifts" element={<CustomGiftsPage />} />
            <Route path="/premium-chocolate" element={<PremiumChocolatePage />} />
            <Route path="/corporate-gifting" element={<CorporateGiftingPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <SiteFooter />
        </div>
      </Bend>
    </BrowserRouter>
  );
}

export default App;
