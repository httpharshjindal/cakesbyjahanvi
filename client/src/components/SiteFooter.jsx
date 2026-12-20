import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "./SiteIcons";
import { BRAND_NAME, INSTAGRAM_HANDLE, INSTAGRAM_URL, LOCATION, PHONE_DISPLAY, contactLink } from "../site";

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="footer-brand" to="/" aria-label={`${BRAND_NAME} home`}>
          <span className="footer-mark-wrap" aria-hidden="true">
            <img src="/brand-logo.jpg" alt="" className="footer-mark" />
          </span>
          <span className="footer-wordmark">{BRAND_NAME}</span>
          <span className="footer-tagline">HOMEMADE WITH LOVE</span>
        </Link>
        <p className="footer-note">Cakes baked fresh.<br />Chocolates made by hand.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/collections">Collections</Link>
          <Link to="/custom-gifts">Custom cakes</Link>
          <Link to="/premium-chocolate">Chocolates</Link>
          <Link to="/corporate-gifting">Bulk orders</Link>
          <a href={contactLink("a cake or chocolate order")}>WhatsApp to order <ArrowUpRightIcon /></a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">{INSTAGRAM_HANDLE} <ArrowUpRightIcon /></a>
          <span>{LOCATION} · {PHONE_DISPLAY}</span>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {BRAND_NAME}</span>
        <span>Homemade with love in Meerut.</span>
      </div>
    </footer>
  );
}

export default SiteFooter;
