import PageHero from "../components/PageHero";
import { ArrowUpRightIcon } from "../components/SiteIcons";
import { contactLink } from "../site";

function PremiumChocolatePage() {
  return (
    <main className="inner-page">
      <PageHero
        eyebrow="FOR PEOPLE WHO LOVE THE CHOCOLATE PART"
        title="A little more"
        accent=" chocolate."
        description="Hand-finished chocolates made with premium couverture, perfect for gifting, hampers and sweet little indulgences. Ask about seasonal flavours and boxes."
        image="/chocolate-pistachio-bites.jpg"
        imageAlt="Hand-finished pistachio chocolates by Cakes by Jahanvi"
        enquiry="artisan chocolates"
      />
      <section className="chocolate-feature section-wrap" data-reveal>
        <div className="chocolate-feature-copy">
          <p className="eyebrow">A GOOD PLACE TO START</p>
          <h2>Premium couverture.<br /><em>Finished by hand.</em></h2>
          <p>Each piece is made and finished by hand with premium couverture chocolate chosen for its smooth texture and rich flavour. Message us to learn about current creations and gifting boxes.</p>
          <a className="button button-dark" href={contactLink("artisan chocolates and current options")}>Ask about our chocolates <ArrowUpRightIcon /></a>
        </div>
        <div className="chocolate-feature-art"><img src="/chocolate-hazelnut-bites.jpg" alt="Handmade hazelnut crunch chocolates by Cakes by Jahanvi" loading="lazy" /><span>CAKES BY JAHANVI / MADE BY HAND</span></div>
      </section>
      <section className="chocolate-values" data-reveal>
        <div><span>01</span><h3>For gifting</h3><p>Explore chocolate boxes for a host, a friend, a celebration or a thoughtful thank-you.</p></div>
        <div><span>02</span><h3>For your hamper</h3><p>Ask about mixing chocolates with cakes and treats for a personal gift box.</p></div>
        <div><span>03</span><h3>For a quick answer</h3><p>Message us directly about flavours, ingredients, pricing and order details.</p></div>
      </section>
      <section className="page-note-band page-note-light" data-reveal>
        <p className="eyebrow">HAVE A QUESTION?</p><h2>Ask us about<br /><em>the chocolates.</em></h2>
        <a className="button button-dark" href={contactLink("artisan chocolate boxes and details")}>Message us about chocolates <ArrowUpRightIcon /></a>
        <a className="below-link" href={contactLink("chocolate boxes and availability")}>Ask about current boxes <ArrowUpRightIcon /></a>
      </section>
    </main>
  );
}

export default PremiumChocolatePage;
