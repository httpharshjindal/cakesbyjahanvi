import { contactLink } from "../site";
import { ArrowUpRightIcon } from "./SiteIcons";

function PageHero({ eyebrow, title, accent, description, image, imageAlt, enquiry }) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy" data-reveal>
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1>{title}<em>{accent}</em></h1>
        <p className="page-hero-description">{description}</p>
        <div className="hero-actions">
          <a className="button button-cream" href={contactLink(enquiry)}>Message us <ArrowUpRightIcon /></a>
          <a className="button button-light" href={contactLink("a cake or chocolate order")}>Ask about ordering <ArrowUpRightIcon /></a>
        </div>
      </div>
      <div className="page-hero-art" data-reveal>
        <img src={image} alt={imageAlt} />
        <span className="page-image-label">CAKES BY JAHANVI / SWEET EDIT</span>
      </div>
    </section>
  );
}

export default PageHero;
