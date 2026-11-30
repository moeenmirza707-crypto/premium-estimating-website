import Link from "next/link";
import Image from "next/image";
import QuoteForm from "../components/QuoteForm";

export const metadata = {
  title: "Request a Free Construction Estimate",
  description: "Tell Premium Estimating about your next residential, commercial, or industrial project. Request a free quote for construction estimating or material takeoff services.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Premium Estimating", description: "Request a free quote for your next construction project.", url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <div><span className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Start a conversation</span><h1>Let&apos;s talk about<br /><em>what you&apos;re building.</em></h1></div>
          <p>Share a few details about your project. We&apos;ll help you take the next step toward a clear, dependable estimate.</p>
        </div>
      </section>
      <section className="contact-section section-pad">
        <div className="container contact-grid">
          <aside className="contact-sidebar">
            <span className="eyebrow">Contact information</span>
            <h2>A good project<br />starts with a <em>conversation.</em></h2>
            <p>Tell us what you need priced, where the project is located, and when you need support.</p>
            <div className="contact-method"><span className="contact-icon" aria-hidden="true">✉</span><div><span>Email our team</span><Link href="mailto:quotes@premiumestimating.com">quotes@premiumestimating.com</Link></div></div>
            <div className="contact-method"><span className="contact-icon" aria-hidden="true">⌖</span><div><span>Where we work</span><strong>Supporting projects across the USA</strong></div></div>
            <div className="contact-note"><span aria-hidden="true">✳</span><p>Have drawings ready? You can select a file below, then attach it to the email draft before sending.</p></div>
            <div className="contact-image"><Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" alt="Blueprint plans and estimator workspace" width={1000} height={400} sizes="(max-width: 540px) 90vw, 30vw" /></div>
          </aside>
          <div className="contact-form-panel">
            <div className="form-panel-heading"><span className="eyebrow">Request a free quote</span><h2>Tell us about your project.</h2><p>Fields marked <span aria-hidden="true">*</span> are required.</p></div>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
