import PageHero from "../components/PageHero";
import { ArrowUpRightIcon } from "../components/SiteIcons";
import { contactLink } from "../site";

function CorporateGiftingPage() {
  return (
    <main className="inner-page">
      <PageHero
        eyebrow="CAKES & CHOCOLATES FOR CELEBRATIONS"
        title="Say thanks."
        accent=" With something sweet."
        description="Thoughtful cake and chocolate orders for teams, clients, events, festive gifting and company milestones. Tell us what you’re planning and ask about a bulk order."
        image="/chocolate-bonbons.jpg"
        imageAlt="Assorted hand-finished chocolates for gifting and bulk orders"
        enquiry="a bulk or corporate order"
      />
      <section className="corporate-intro section-wrap" data-reveal>
        <div><p className="eyebrow">GOOD TO SHARE, EASY TO TALK THROUGH</p><h2>One team.<br /><em>Lots of reasons.</em></h2></div>
        <div><p>Festive gifting, event cakes, thank-you boxes, work anniversaries, celebration treats. Whatever the moment, we can help you plan cake and chocolate orders for the people behind your business.</p><p>To get the conversation started, tell us roughly how many orders you need, the occasion, and the date you have in mind.</p><a className="button button-dark" href={contactLink("a bulk or corporate enquiry")}>Discuss a bulk order <ArrowUpRightIcon /></a></div>
      </section>
      <section className="corporate-occasions" data-reveal>
        <div className="occasion-panel occasion-panel-one"><p>01 / FESTIVE & CORPORATE GIFTING</p><h3>A sweet<br /><em>thank-you.</em></h3><a href={contactLink("festive and corporate gifting")}>Ask about gifting <ArrowUpRightIcon /></a></div>
        <div className="occasion-panel occasion-panel-two"><p>02 / EVENTS & CELEBRATIONS</p><h3>Something good<br /><em>to share.</em></h3><a href={contactLink("cakes and chocolates for an event")}>Ask about an order <ArrowUpRightIcon /></a></div>
        <div className="occasion-panel occasion-panel-three"><p>03 / MILESTONES & ANNIVERSARIES</p><h3>Mark the<br /><em>moment.</em></h3><a href={contactLink("a cake or chocolate order for a milestone")}>Tell us your idea <ArrowUpRightIcon /></a></div>
      </section>
      <section className="corporate-steps section-wrap" data-reveal>
        <p className="eyebrow">START WITH A MESSAGE</p><h2>We’ll take it<br /><em>one detail at a time.</em></h2>
        <div className="corporate-checklist"><span>Occasion and audience</span><span>Approximate quantity</span><span>Date and delivery location</span><span>Flavours and preferences</span></div>
        <a className="button button-dark" href={contactLink("a bulk cake and chocolate order; I can share the occasion, quantity, date and preferences")}>Start your bulk enquiry <ArrowUpRightIcon /></a>
      </section>
    </main>
  );
}

export default CorporateGiftingPage;
