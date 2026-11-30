import Link from "next/link";
import Image from "next/image";
import SectionHeading from "../components/SectionHeading";

export const metadata = {
  title: "Construction Estimating & Takeoff Services",
  description: "Explore 16 construction estimating and material takeoff services for residential, commercial, and industrial contractors across the United States.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Construction Estimating Services", description: "One estimating partner for 16 construction trades and takeoff services.", url: "/services" },
};

const services = [
  { title: "Construction Estimating Services", category: "Project-wide support", description: "Clear, structured cost estimates that bring project scope, quantities, and pricing into one useful view.", image: "photo-1504307651254-35680f356dfd", alt: "Construction project team at a building site" },
  { title: "Residential Estimating", category: "Building type", description: "Cost estimating for custom homes, new residential builds, renovations, additions, and multifamily work.", image: "photo-1600607687939-ce8a6c25118c", alt: "Modern home with detailed exterior finishes" },
  { title: "Commercial Estimating", category: "Building type", description: "Trade-level project pricing for commercial buildings, offices, retail, hospitality, and tenant improvements.", image: "photo-1486406146926-c627a92ad1ab", alt: "Contemporary commercial tower and city architecture" },
  { title: "Industrial Estimating", category: "Building type", description: "Organized estimating support for industrial facilities, operational spaces, and complex project scopes.", image: "photo-1513828583688-c52646e0f8f3", alt: "Industrial facility with structural steel framework" },
  { title: "Concrete Estimating", category: "Structural trades", description: "Concrete quantities and cost breakdowns for foundations, slabs, walls, reinforcing, and related work.", image: "photo-1513467655676-561b7d489a88", alt: "Concrete and reinforcing work on a construction site" },
  { title: "Electrical Estimating", category: "Building systems", description: "Electrical takeoffs and pricing support for lighting, power distribution, devices, and associated scopes.", image: "photo-1621905251189-08b45d6a269e", alt: "Electrician completing commercial electrical installation" },
  { title: "Mechanical Estimating", category: "Building systems", description: "Mechanical scope takeoffs for HVAC equipment, ductwork, piping, and related system components.", image: "photo-1621905251918-48416bd8575a", alt: "Mechanical systems and ductwork installation" },
  { title: "Plumbing Estimating", category: "Building systems", description: "Well-defined plumbing quantities and pricing for fixtures, piping, equipment, and connections.", image: "photo-1607472586893-edb57bdc0e39", alt: "Plumbing pipes and fittings arranged for installation" },
  { title: "Material Takeoff Services", category: "Quantity services", description: "Itemized material counts and quantities from project documents to support purchasing and bid preparation.", image: "photo-1503387762-592deb58ef4e", alt: "Construction drawings prepared for a material takeoff" },
  { title: "Quantity Takeoff Services", category: "Quantity services", description: "Measured quantities organized by trade and scope to make project review and cost planning easier.", image: "photo-1542621334-a254cf47733d", alt: "Plan sheets and quantity calculations at a workstation" },
  { title: "Roofing Estimating", category: "Building envelope", description: "Roof area, assembly, and accessory takeoffs for new construction, replacement, and renovation projects.", image: "photo-1635424710928-8b2f6d821b26", alt: "Roof construction with shingles and flashing details" },
  { title: "Drywall Estimating", category: "Interior trades", description: "Quantities and pricing for board, framing, finishes, and accessories across interior wall and ceiling scopes.", image: "photo-1620626011761-996317b8d101", alt: "Interior drywall installation in a building under construction" },
  { title: "Flooring Estimating", category: "Interior trades", description: "Room-by-room flooring quantities and scope details for resilient, tile, carpet, wood, and finish transitions.", image: "photo-1600607687920-4e2a09cf159d", alt: "Finished contemporary interior with detailed flooring" },
  { title: "Painting Estimating", category: "Interior trades", description: "Surface quantities and coating scope for interior and exterior painting, preparation, and finish schedules.", image: "photo-1562259949-e8e7689d7828", alt: "Painter applying a clean finish to an interior wall" },
  { title: "Structural Steel Estimating", category: "Structural trades", description: "Takeoff support for structural members, connections, and steel scope shown in project documents.", image: "photo-1504917595217-d4dc5ebe6122", alt: "Steel framework rising at an active construction project" },
  { title: "Sitework & Earthwork Estimating", category: "Civil & sitework", description: "Quantity support for excavation, grading, soil movement, site preparation, and related civil scopes.", image: "photo-1508450859948-4e04fabaa4ea", alt: "Earthmoving equipment preparing a construction site" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero services-hero">
        <Image className="page-hero-image" src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2200&q=85" alt="" width={2200} height={1450} sizes="100vw" priority />
        <div className="hero-overlay" />
        <div className="container page-hero-content"><span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> What we do</span><h1>One partner.<br /><em>Every detail.</em></h1><p>Estimating and takeoff support for the projects—and trades—that move your business forward.</p><Link className="button button-gold" href="/contact">Tell us about your project <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section className="services-catalog section-pad">
        <div className="container">
          <SectionHeading eyebrow="Our services" title="The right expertise for<br />what you&apos;re building." centered>
            Choose the scope that fits your project. Every service is delivered with a clear focus on the details your team needs.
          </SectionHeading>
          <div className="service-catalog-grid">
            {services.map((service, index) => (
              <article className="catalog-card" key={service.title}>
                <Link href="/contact" className="catalog-image-link" aria-label={`Request a quote for ${service.title}`}>
                  <Image src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=900&q=78`} alt={service.alt} width={900} height={650} sizes="(max-width: 540px) 45vw, (max-width: 760px) 30vw, 25vw" />
                  <span className="catalog-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="catalog-arrow" aria-hidden="true">↗</span>
                </Link>
                <div className="catalog-copy"><span className="catalog-category">{service.category}</span><h2>{service.title}</h2><p>{service.description}</p></div>
              </article>
            ))}
          </div>
          <div className="services-bottom-cta"><p>Not sure which service fits? Tell us about your scope and we&apos;ll help you find a starting point.</p><Link className="button button-dark" href="/contact">Talk through your project <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>
    </>
  );
}
