import PageHero from "../components/PageHero";
import { ArrowUpRightIcon, WhatsAppIcon } from "../components/SiteIcons";
import { contactLink } from "../site";

const steps = [
  { number: "01", title: "Tell us about the occasion", body: "Share the date, who it’s for, and any theme, colour or photo you have in mind." },
  { number: "02", title: "Choose your cake & details", body: "We’ll talk through size, flavour, design and finishing touches on WhatsApp." },
  { number: "03", title: "Confirm your order", body: "Once the details feel right, we’ll confirm your order and get baking." },
];

function CustomGiftsPage() {
  return (
    <main className="inner-page">
      <PageHero
        eyebrow="A PERSONAL KIND OF CAKE"
        title="Put a little"
        accent=" you in it."
        description="A favourite theme, flavour, colour or a special photo topper. Tell us what you have in mind and let’s create a custom cake for your celebration."
        image="/cake-boss-baby.jpg"
        imageAlt="Custom Boss Baby birthday theme cake by Cakes by Jahanvi"
        enquiry="a custom cake"
      />
      <section className="steps-section section-wrap" data-reveal>
        <div className="page-section-heading">
          <div><p className="eyebrow">FROM YOUR IDEA TO YOUR CAKE</p><h2>Easy to imagine.<br /><em>Easy to ask.</em></h2></div>
          <p>No long forms or guesswork. Send us a WhatsApp message and we can talk through the occasion and the options together.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => <article className="step-card" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}
        </div>
      </section>
      <section className="custom-story" data-reveal>
        <div className="custom-story-image"><img src="/cake-anniversary.jpg" alt="Floral 25th anniversary cake made by Cakes by Jahanvi" loading="lazy" /></div>
        <div className="custom-story-copy"><p className="eyebrow eyebrow-light">THE DETAILS MAKE IT YOURS</p><h2>Small touches.<br /><em>Big feeling.</em></h2><p>Whether you are celebrating a birthday, an anniversary or a special milestone, tell us what would make the cake feel just right.</p><a className="button button-cream" href={contactLink("a custom cake idea and personalisation options")}>Share your idea <ArrowUpRightIcon /></a></div>
      </section>
      <section className="page-cta-band"><div><p className="eyebrow">READY WHEN YOU ARE</p><h2>Let’s make it<br /><em>feel personal.</em></h2></div><div className="page-cta-actions"><a className="button button-dark" href={contactLink("a custom cake")}>Message on WhatsApp <WhatsAppIcon /></a><a className="text-link" href={contactLink("cake flavours, sizing and availability")}>Ask about flavours &amp; pricing <ArrowUpRightIcon /></a></div></section>
    </main>
  );
}

export default CustomGiftsPage;
