import CollectionCard from "../components/CollectionCard";
import PageHero from "../components/PageHero";
import { ArrowUpRightIcon } from "../components/SiteIcons";
import { galleryItems, contactLink } from "../site";

function CollectionsPage() {
  return (
    <main className="inner-page">
      <PageHero
        eyebrow="THE CAKES BY JAHANVI EDIT"
        title="Find your kind"
        accent=" of sweet."
        description="Explore custom celebration cakes, theme cakes, Janmashtami specials and hand-finished chocolates from Cakes by Jahanvi. Message us on WhatsApp for flavours, pricing and availability."
        image="/cake-rainbow.jpg"
        imageAlt="Rainbow butterfly celebration cake by Cakes by Jahanvi"
        enquiry="the Cakes by Jahanvi collection"
      />
      <section className="page-section section-wrap">
        <div className="page-section-heading" data-reveal>
          <div><p className="eyebrow">A FEW WAYS TO MAKE SOMEONE’S DAY</p><h2>Treats with a little<br /><em>something extra.</em></h2></div>
          <p>Browse the ideas below. If you have a particular occasion, theme or question about what is available, send us a message.</p>
        </div>
        <div className="collection-grid gallery-grid">
          {galleryItems.map((item) => <CollectionCard item={item} compact key={item.number} />)}
        </div>
      </section>
      <section className="page-note-band" data-reveal>
        <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
        <h2>We’d love to hear<br /><em>what you’re imagining.</em></h2>
        <a className="button button-dark" href={contactLink("a cake or chocolate from the collection")}>Ask about the collection <ArrowUpRightIcon /></a>
      </section>
    </main>
  );
}

export default CollectionsPage;
