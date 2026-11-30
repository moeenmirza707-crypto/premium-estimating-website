import Link from "next/link";
import Image from "next/image";
import SectionHeading from "../components/SectionHeading";

export const metadata = {
  title: "About Our Construction Estimating Team",
  description: "Get to know Premium Estimating: a construction estimating partner focused on clear communication, thoughtful takeoffs, and practical project support nationwide.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Premium Estimating", description: "Meet the estimating partner helping contractors build with confidence.", url: "/about" },
};

const expertise = [
  ["01", "A practical point of view", "We approach every project with the realities of bidding, procurement, and building in mind."],
  ["02", "Trade-by-trade thinking", "From concrete and structure to finishes and systems, we organize the work into a clearer picture."],
  ["03", "Care in the details", "We value a well-defined scope, transparent assumptions, and deliverables that are easy to put to work."],
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero about-hero">
        <Image className="page-hero-image" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85" alt="" width={2200} height={1450} sizes="100vw" priority />
        <div className="hero-overlay" />
        <div className="container page-hero-content"><span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Who we are</span><h1>Built on trust.<br /><em>Measured in detail.</em></h1><p>We help construction teams make informed decisions, one clear estimate at a time.</p></div>
      </section>

      <section className="about-intro section-pad">
        <div className="container about-intro-grid">
          <div><span className="eyebrow">About Premium Estimating</span><h2>We believe better building starts with <em>better clarity.</em></h2></div>
          <div><p className="lead">Premium Estimating exists to make the numbers behind construction more approachable, organized, and useful.</p><p>We work alongside contractors and construction companies across the United States, bringing focused estimating and takeoff support to projects at every scale. Our role is simple: understand the scope, treat the details with care, and deliver work your team can use.</p><p>Every project deserves an estimate built around its plans—not a one-size-fits-all answer.</p><Link className="text-link" href="/contact">Start a conversation <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container mission-grid">
          <div className="mission-image"><Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80" alt="Architectural plan set and working drawings" width={1200} height={1000} sizes="(max-width: 540px) 100vw, 50vw" /><span className="image-label">THE DETAILS MAKE THE DIFFERENCE</span></div>
          <div className="mission-cards">
            <article><span className="eyebrow">Our mission</span><h2>Make estimating feel <em>clearer.</em></h2><p>To give builders reliable, thoughtfully structured estimating support that helps them plan, price, and pursue work with greater clarity.</p></article>
            <article><span className="eyebrow">Our vision</span><h2>Be the partner behind <em>better building.</em></h2><p>To raise the standard for how estimating partners collaborate with the people who bring projects to life.</p></article>
          </div>
        </div>
      </section>

      <section className="expertise-section section-pad">
        <div className="container expertise-grid">
          <div><span className="eyebrow">Our expertise</span><h2>Grounded in the work.<br /><em>Focused on what matters.</em></h2><p>Our estimating approach connects the plans on paper to the decisions teams make in the field and at the bid table.</p></div>
          <div className="expertise-list">{expertise.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="team-section">
        <div className="team-image"><Image src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85" alt="Construction professionals collaborating around project documents" width={1600} height={1100} sizes="(max-width: 540px) 100vw, 50vw" /></div>
        <div className="team-copy"><span className="eyebrow eyebrow-light">The people behind the plans</span><h2>A professional team.<br /><em>A personal approach.</em></h2><p>Every estimate is shaped by people who care about getting the details right. Our team brings a collaborative mindset, careful review, and a respect for the work that contractors do every day.</p><p>We believe good partnerships are built on listening, clear expectations, and being accountable to the scope in front of us.</p><Link className="text-link text-link-light" href="/contact">Meet us on your next project <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="about-why section-pad">
        <div className="container"><SectionHeading eyebrow="Why work with us" title="More than an estimate.<br />A steady partner." centered /><div className="about-value-grid"><article><span>✳</span><h3>Thoughtful, not templated</h3><p>Support shaped around your actual project scope and the deliverables you ask for.</p></article><article><span>⌖</span><h3>Clear from the start</h3><p>We work to establish what is included and what information is needed before we begin.</p></article><article><span>↗</span><h3>Ready when you are</h3><p>A responsive estimating partner for the next bid, the next phase, or the next question.</p></article></div></div>
      </section>

      <section className="quote-banner"><div className="container quote-banner-inner"><div><span className="eyebrow eyebrow-light">Let&apos;s build a better bid</span><h2>We&apos;re ready when<br />your plans are.</h2></div><Link className="button button-gold" href="/contact">Get a free quote <span aria-hidden="true">↗</span></Link></div></section>
    </>
  );
}
