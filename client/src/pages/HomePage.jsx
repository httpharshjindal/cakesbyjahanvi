import { Link } from "react-router-dom";
import Bend from "../components/Bend";
import CollectionCard from "../components/CollectionCard";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  CakeIcon,
  SparklesIcon,
  StarIcon,
  WhatsAppIcon,
} from "../components/SiteIcons";
import { collections, contactLink, INSTAGRAM_HANDLE, INSTAGRAM_URL, LOCATION } from "../site";

const sweetGallery = [
  {
    title: "Rainbow butterfly cake",
    detail: "A little showstopper",
    image: "/cake-rainbow.jpg",
    alt: "Pink pastel rainbow cake decorated with butterflies and macarons",
  },
  {
    title: "Boss Baby theme cake",
    detail: "Made for their big day",
    image: "/cake-boss-baby.jpg",
    alt: "Blue and white Boss Baby theme birthday cake by Cakes by Jahanvi",
  },
  {
    title: "Hand-painted bonbons",
    detail: "A little work of art",
    image: "/chocolate-bonbons.jpg",
    alt: "Hand-finished artisan chocolate bonbons arranged on a tray",
  },
];

function HomePage() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-copy" data-reveal>
          <p className="hero-kicker"><span className="kicker-line" /> HOMEMADE WITH LOVE · {LOCATION.toUpperCase()}</p>
          <h1>A little sweetness, <em>baked with love.</em></h1>
          <p className="hero-description">
            Custom cakes, hand-painted chocolates and thoughtful celebration boxes, made fresh in Meerut for every moment worth remembering.
          </p>
          <div className="hero-highlights" aria-label="What Cakes by Jahanvi offers">
            <span><CakeIcon /> Custom cakes</span>
            <span><StarIcon /> Handmade chocolates</span>
            <span><BriefcaseIcon /> Festive & bulk orders</span>
          </div>
          <div className="hero-actions">
            <a className="button button-dark" href={contactLink("a cake or chocolate order")}>Explore our sweets <ArrowUpRightIcon /></a>
            <a className="button button-light" href={contactLink("a cake or chocolate enquiry")}><WhatsAppIcon /> Message on WhatsApp</a>
          </div>
          <div className="hero-footnote">
            <span className="hero-footnote-mark"><CakeIcon /></span>
            <span>Baked fresh to order <i /> Finished by hand <i /> Saraswati Lok, Meerut</span>
          </div>
        </div>
        <div className="hero-visual" data-reveal>
          <img className="hero-video" src="/cake-rainbow.jpg" alt="Pastel rainbow butterfly celebration cake made by Cakes by Jahanvi" />
          <div className="hero-stamp" aria-hidden="true"><SparklesIcon /><span>MADE</span><b>WITH</b><span>LOVE</span></div>
          <div className="hero-product-note">
            <span className="hero-product-icon"><CakeIcon /></span>
            <span><strong>Cakes, chocolates &amp; more</strong><small>Made fresh for your moments</small></span>
          </div>
          <p className="visual-caption"><span>CAKES BY JAHANVI</span><span>Homemade with love in Meerut</span></p>
        </div>
      </section>

      <section className="intro-strip" aria-label="Cakes by Jahanvi" data-reveal>
        <p>Cakes baked to order</p><SparklesIcon className="intro-sparkle" /><p>Chocolates made by hand</p><SparklesIcon className="intro-sparkle" /><p>Made for your celebrations</p>
      </section>

      <section className="collections section-wrap" id="collections">
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">FIND YOUR KIND OF SWEET</p>
            <h2>Thoughtful treats.<br /><em>Made for your moments.</em></h2>
          </div>
          <p className="section-intro">From custom theme cakes to hand-finished chocolates, find something lovely for birthdays, festivals and everyday surprises.</p>
        </div>
        <nav className="category-nav" aria-label="Cake and chocolate categories" data-reveal>
          {collections.map((item) => <Link to={item.route} key={item.id}>{item.title}<ArrowUpRightIcon /></Link>)}
        </nav>
        <div className="collection-grid">
          {collections.map((item) => <CollectionCard item={item} key={item.id} />)}
        </div>
        <div className="catalogue-link-wrap" data-reveal>
          <a className="button button-outline" href={contactLink("a cake or chocolate order")}>Ask about an order <ArrowUpRightIcon /></a>
        </div>
      </section>

      <section className="craft-section" id="about">
        <div className="craft-image-wrap" data-reveal>
          <video className="craft-video" autoPlay muted loop playsInline preload="none" poster="/chocolate-hazelnut-bites.jpg" aria-label="Hand-finishing artisan chocolates at Cakes by Jahanvi">
            <source src="/chocolate-art.mp4" type="video/mp4" />
          </video>
          <span className="craft-image-note">THE ART OF CHOCOLATE</span>
        </div>
        <div className="craft-copy" data-reveal>
          <p className="eyebrow eyebrow-light">HOMEMADE, WITH LOVE</p>
          <h2>Made by hand.<br /><em>Made to feel<br />special.</em></h2>
          <p>From custom theme cakes to hand-painted chocolates, every order is made fresh in our Meerut kitchen with attention to every little detail.</p>
          <ul className="service-list">
            <li><span>01</span><div><strong>Custom theme cakes</strong><small>Birthday, anniversary and kids' theme cakes designed around your idea.</small></div><ArrowUpRightIcon /></li>
            <li><span>02</span><div><strong>Hand-finished chocolates</strong><small>Premium couverture chocolates, finished by hand for gifting and hampers.</small></div><ArrowUpRightIcon /></li>
            <li><span>03</span><div><strong>Festive &amp; bulk orders</strong><small>Janmashtami specials, corporate gifting and celebration boxes.</small></div><ArrowUpRightIcon /></li>
          </ul>
          <Link className="button button-cream" to="/custom-gifts">Plan your custom cake <ArrowRightIcon /></Link>
        </div>
      </section>

      <Bend
        className="bend-section"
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
        <section className="chocolate-gallery-section">
          <div className="chocolate-gallery-heading section-wrap" data-reveal>
            <div>
              <p className="eyebrow">A CLOSER LOOK AT OUR SWEETS</p>
              <h2>Little works<br /><em>of sweet art.</em></h2>
            </div>
            <p>Every cake and chocolate is finished by hand, so no two orders look exactly alike. Take a closer look at what we make in Meerut.</p>
          </div>
          <div className="chocolate-gallery-grid section-wrap">
            {sweetGallery.map((item) => (
              <Link className="chocolate-gallery-card" to="/collections" key={item.title} data-reveal aria-label={`Explore ${item.title}`}>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <span className="chocolate-gallery-copy"><small>{item.detail}</small><strong>{item.title}</strong><span className="chocolate-gallery-arrow"><ArrowUpRightIcon /></span></span>
              </Link>
            ))}
          </div>
        </section>
      </Bend>

      <section className="moments-section">
        <div className="moments-heading" data-reveal>
          <p className="eyebrow">A LITTLE SOMETHING FOR</p>
          <h2>All the moments<br /><em>in between.</em></h2>
          <p>Some days deserve a showstopper cake. Some simply call for a box of something sweet.</p>
        </div>
        <div className="moment-grid">
          <Link to="/custom-gifts" className="moment-card moment-card-one" data-reveal><span>01 / FOR BIRTHDAYS</span><strong>Make a wish.</strong><span className="moment-card-arrow"><ArrowUpRightIcon /></span></Link>
          <Link to="/collections" className="moment-card moment-card-two" data-reveal><span>02 / FOR EVERY CELEBRATION</span><strong>Worth celebrating.</strong><span className="moment-card-arrow"><ArrowUpRightIcon /></span></Link>
          <Link to="/premium-chocolate" className="moment-card moment-card-three" data-reveal><span>03 / FOR CHOCOLATE LOVERS</span><strong>A little box of joy.</strong><span className="moment-card-arrow"><ArrowUpRightIcon /></span></Link>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-orbit" aria-hidden="true" data-reveal>
          <img className="contact-orbit-mark" src="/brand-logo.jpg" alt="" />
          <SparklesIcon className="contact-orbit-sparkle" />
        </div>
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">A REAL PERSON, A REAL CONVERSATION</p>
          <h2>Not sure what to order?<br /><em>Let’s plan something sweet.</em></h2>
          <p>Tell us about the occasion, the theme, your favourite flavours, or the idea you have in mind. We’ll help you plan the perfect cake or chocolate box.</p>
        </div>
        <a className="button button-dark" href={contactLink("help planning a cake or chocolate order")} data-reveal>Message on WhatsApp <WhatsAppIcon /></a>
      </section>

      <section className="social-section">
        <div data-reveal><p className="eyebrow">HANDMADE IN MEERUT</p><h2>Homemade with love.<br /><em>Made for your celebrations.</em></h2></div>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-reveal>{INSTAGRAM_HANDLE} <ArrowUpRightIcon /></a>
      </section>
    </main>
  );
}

export default HomePage;
