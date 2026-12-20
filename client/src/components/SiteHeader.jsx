import { Link, NavLink } from "react-router-dom";
import { ArrowUpRightIcon, WhatsAppIcon } from "./SiteIcons";
import { BRAND_NAME, contactLink, LOCATION } from "../site";

function SiteHeader() {
  return (
    <>
      <div className="top-note">
        <span>Homemade with love · {LOCATION}</span>
        <a href={contactLink("a cake or chocolate enquiry")}>Message on WhatsApp <ArrowUpRightIcon /></a>
      </div>
      <header className="site-header">
        <Link className="brand-lockup" to="/" aria-label={`${BRAND_NAME} home`}>
          <img src="/brand-logo.jpg" alt="" className="brand-mark" />
          <span className="brand-wordmark">
            <strong>{BRAND_NAME}</strong>
            <small>HOMEMADE WITH LOVE</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/collections">Collections</NavLink>
          <NavLink to="/custom-gifts">Custom cakes</NavLink>
          <NavLink to="/premium-chocolate">Chocolates</NavLink>
          <NavLink to="/corporate-gifting">Bulk orders</NavLink>
        </nav>
        <a className="header-cta" href={contactLink("a cake or chocolate order")}>
          <WhatsAppIcon /> WhatsApp us
        </a>
      </header>
    </>
  );
}

export default SiteHeader;
