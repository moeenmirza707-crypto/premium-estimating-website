import Link from "next/link";
import Image from "next/image";
import SectionHeading from "./components/SectionHeading";

const services = [
  { number: "01", title: "Construction Estimating", text: "Detailed, scope-driven estimates that help you bid with confidence and keep your costs in focus.", image: "photo-1504307651254-35680f356dfd", alt: "Construction crew working on an active jobsite" },
  { number: "02", title: "Material Takeoffs", text: "Well-organized quantity takeoffs that bring clarity to purchasing, planning, and project budgets.", image: "photo-1503387762-592deb58ef4e", alt: "Architectural plans laid out for review" },
  { number: "03", title: "Residential Estimating", text: "Practical cost breakdowns for new homes, renovations, additions, and multi-family developments.", image: "photo-1600607687939-ce8a6c25118c", alt: "Contemporary residential construction" },
  { number: "04", title: "Commercial Estimating", text: "Trade-by-trade pricing support for offices, retail spaces, hospitality, and commercial builds.", image: "photo-1486406146926-c627a92ad1ab", alt: "Modern commercial buildings in a city" },
];

const industries = ["Residential", "Commercial", "Industrial", "Institutional", "Multifamily", "Civil & sitework"];
const process = [
  ["01", "Share your plans", "Send drawings, specifications, addenda, and any project notes that will help define the scope."],
  ["02", "We review the scope", "We confirm the project details, trades, deliverables, and timing before estimating begins."],
  ["03", "Receive your estimate", "Get a structured, easy-to-review estimate or takeoff ready to support your next decision."],
];
const faqs = [
  ["What do I need to provide for an estimate?", "Share the latest drawings and specifications you have, along with addenda, project location, and the trades or scope you want priced. If some information is still in progress, let us know and we can clarify what is needed."],
  ["Do you work with contractors across the United States?", "Yes. Our estimating support is delivered remotely for contractors, builders, and construction teams throughout the United States."],
  ["Can you estimate only selected trades?", "Yes. You can request a complete project estimate or focus on specific trades, quantities, or scopes that your team needs to price."],
  ["How do I request a quote?", "Use the contact form to share your project type and details. It prepares an email request so you can review it and send it with your plans attached."],
];

export const metadata = {
  title: "Construction Estimating Services for U.S. Contractors",
  description: "Bid with confidence. Premium Estimating provides accurate construction estimates and material takeoffs for residential, commercial, and industrial projects across the USA.",
  alternates: { canonical: "/" },
  openGraph: { title: "Premium Estimating | Build with Confidence", description: "Construction cost estimating and takeoff services for contractors nationwide.", url: "/" },
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Premium Estimating",
    url: "https://moeenmirza707-crypto.github.io/premium-estimating-website/",
    description: "Construction estimating and material takeoff services for contractors and builders across the United States.",
    areaServed: { "@type": "Country", name: "United States" },
    knowsAbout: ["Construction cost estimating", "Material takeoffs", "Quantity takeoffs", "Residential construction", "Commercial construction"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="hero">
        <Image className="hero-image" src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85" alt="" width={2200} height={1450} sizes="100vw" priority />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Construction estimating, redefined</span>
          <h1>Build with<br /><em>confidence.</em></h1>
          <p>Thoughtful estimates. Clear takeoffs. A better way to move your projects forward.</p>
          <div className="hero-actions">
            <Link className="button button-gold" href="/contact">Get a free quote <span aria-hidden="true">↗</span></Link>
            <Link className="text-link text-link-light" href="/services">Explore our services <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-caption"><span className="caption-dot" /> ESTIMATING PARTNERS FOR BUILDERS ACROSS THE USA</div>
        </div>
        <div className="hero-index"><span>01</span> / 04</div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-grid">
          <div className="intro-kicker"><span className="eyebrow">The value of a better estimate</span><span className="intro-rule" /></div>
          <div className="intro-copy">
            <h2>Good projects start<br />with <em>clear numbers.</em></h2>
            <p className="lead">In a competitive bid, clarity matters. Premium Estimating gives contractors and construction teams a dependable partner for the details behind every decision.</p>
            <p>From early-stage budgets to trade-specific takeoffs, we bring order to the scope so you can focus on the work ahead. Straightforward communication and carefully structured deliverables are built into every estimate.</p>
            <Link className="text-link" href="/about">Get to know us <span aria-hidden="true">→</span></Link>
          </div>
          <div className="intro-photo-wrap">
            <Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1100&q=80" alt="Construction drawings and material samples on a project table" width={1100} height={850} sizes="(max-width: 760px) 90vw, 35vw" />
            <div className="photo-note"><span>PRECISION</span><strong>In every detail.</strong><i aria-hidden="true">✳</i></div>
          </div>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="container">
          <div className="section-topline"><span className="eyebrow">What we do</span><Link className="text-link" href="/services">All services <span aria-hidden="true">→</span></Link></div>
          <SectionHeading title="The right support for<br />the work you build." />
          <div className="service-preview-grid">
            {services.map((service) => (
              <Link className="service-preview" href="/services" key={service.number}>
                <div className="service-image"><Image src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=800&q=78`} alt={service.alt} width={800} height={600} sizes="(max-width: 540px) 45vw, (max-width: 760px) 40vw, 25vw" /><span className="service-number">{service.number}</span></div>
                <div className="service-preview-copy"><h3>{service.title}</h3><p>{service.text}</p><span className="circle-arrow" aria-hidden="true">↗</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="industries-section">
        <div className="container industries-grid">
          <div>
            <span className="eyebrow eyebrow-light">Industries we serve</span>
            <h2>Every project<br />has its own <em>blueprint.</em></h2>
            <p>Different sectors. Different scopes. One careful approach to getting the numbers right.</p>
            <Link className="text-link text-link-light" href="/services">Find your service <span aria-hidden="true">→</span></Link>
          </div>
          <div className="industry-list">{industries.map((industry, index) => <div className="industry-item" key={industry}><span>0{index + 1}</span><strong>{industry}</strong><span aria-hidden="true">↗</span></div>)}</div>
        </div>
      </section>

      <section className="why-section section-pad">
        <div className="container why-grid">
          <div className="why-visual">
            <Image src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=80" alt="Construction professionals coordinating work on site" width={1100} height={1200} sizes="(max-width: 760px) 90vw, 40vw" />
            <div className="why-stamp"><span>BUILT ON</span><strong>Trust<br />&amp; detail</strong><i aria-hidden="true">✳</i></div>
          </div>
          <div className="why-copy">
            <span className="eyebrow">Why Premium Estimating</span>
            <h2>A partner who<br />sees the <em>whole picture.</em></h2>
            <p className="lead">A useful estimate is more than a number. It is a clear view of your scope and a stronger starting point for the decisions ahead.</p>
            <div className="benefit-list">
              <div><span className="benefit-icon">01</span><div><h3>Detail that makes sense</h3><p>Organized, trade-aware deliverables designed to be easy to review and use.</p></div></div>
              <div><span className="benefit-icon">02</span><div><h3>Communication, without the guesswork</h3><p>Clear expectations around scope, information, and what your estimate includes.</p></div></div>
              <div><span className="benefit-icon">03</span><div><h3>Support shaped around your project</h3><p>Focused estimating help for the trades and deliverables your team actually needs.</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="A clear path from plans<br />to a confident bid." centered />
          <div className="process-grid">{process.map(([number, title, text]) => <div className="process-card" key={number}><span className="process-number">{number}</span><span className="process-icon" aria-hidden="true">{number === "01" ? "↗" : number === "02" ? "⌕" : "✓"}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>

      <section className="faq-section section-pad">
        <div className="container faq-grid">
          <div><span className="eyebrow">Good to know</span><h2>Questions,<br /><em>answered.</em></h2><p>Need more detail about your project? We&apos;re happy to help you figure out the next step.</p><Link className="text-link" href="/contact">Talk with our team <span aria-hidden="true">→</span></Link></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="quote-banner">
        <div className="container quote-banner-inner"><div><span className="eyebrow eyebrow-light">Your next project starts here</span><h2>Let&apos;s put a clear<br />number on it.</h2></div><Link className="button button-gold" href="/contact">Request your free quote <span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}
