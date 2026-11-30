import Link from "next/link";

const services = [
  "Construction estimating",
  "Material takeoffs",
  "Residential estimating",
  "Commercial estimating",
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand footer-logo" href="/">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 42 42" fill="none">
                <path d="M5 34V15.5L21 6l16 9.5V34" stroke="currentColor" strokeWidth="2" />
                <path d="M13 34V22h16v12M18 22v12m7-12v12M5 34h32" stroke="currentColor" strokeWidth="2" />
                <path d="m9 15 12-7 12 7" stroke="#C9A96E" strokeWidth="2.5" />
              </svg>
            </span>
            <span className="brand-copy">
              <span className="brand-name">PREMIUM</span>
              <span className="brand-subtitle">ESTIMATING</span>
            </span>
          </Link>
          <p>Confidence in every number. Estimating support for the people who build what&apos;s next.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link href="/">Home</Link>
          <Link href="/about">About us</Link>
          <Link href="/services">Our services</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-column">
          <h2>Core services</h2>
          {services.map((service) => (
            <Link href="/services" key={service}>{service}</Link>
          ))}
        </div>
        <div className="footer-column footer-contact">
          <h2>Let&apos;s talk</h2>
          <p>Have plans in hand? We&apos;re ready to help you price your next project.</p>
          <Link className="footer-email" href="/contact">Request a free quote <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Premium Estimating. All rights reserved.</span>
        <span>Estimating support, nationwide.</span>
      </div>
    </footer>
  );
}
