import { Link } from "react-router-dom";
import { ArrowRightIcon, ArrowUpRightIcon } from "./SiteIcons";
import { contactLink } from "../site";

function CollectionCard({ item, compact = false }) {
  const destination = item.route || "/custom-gifts";
  const enquiry = item.enquiry || item.title;

  return (
    <article className={`collection-card${compact ? " collection-card-compact" : ""}`} id={item.id} data-reveal>
      <Link className="collection-image-link" to={destination} aria-label={`Discover ${item.title}`}>
        <img className="collection-image" src={item.image} alt={item.imageAlt || item.alt} loading="lazy" />
        <span className="image-arrow"><ArrowUpRightIcon /></span>
      </Link>
      <div className="collection-copy">
        {item.eyebrow && <p className="eyebrow">{item.eyebrow}</p>}
        <h3>{item.title}</h3>
        {item.price && <p className="collection-price"><span>{item.priceLabel || "From"}</span>{item.price}</p>}
        {item.description && <p className="collection-description">{item.description}</p>}
        <div className="card-actions">
          <Link className="text-link" to={destination}>{compact ? "Discover" : "Explore this collection"} <ArrowRightIcon /></Link>
          <a className="card-enquiry" href={contactLink(enquiry)}>Ask on WhatsApp <ArrowUpRightIcon /></a>
        </div>
      </div>
    </article>
  );
}

export default CollectionCard;
