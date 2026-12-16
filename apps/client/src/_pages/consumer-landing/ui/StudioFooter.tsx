import Image from "next/image";

type StudioFooterLabels = {
  home: string;
  services: string;
  contact: string;
  policies: string;
  capabilities: string;
  offeringIdea: string;
  offeringAi: string;
  offeringApps: string;
  offeringAutomation: string;
  offeringWebsites: string;
  studio: string;
  developer: string;
  portfolio: string;
  insights: string;
  process: string;
  inquiry: string;
  personalPortfolio: string;
  devBlog: string;
  book: string;
  baro: string;
  jsonViewer: string;
  gyeot: string;
  carouselMaker: string;
  social: string;
  companyTagline: string;
  privacy: string;
  terms: string;
};

type StudioFooterProps = {
  labels: StudioFooterLabels;
  locale: "ko" | "en";
  privacyHref: string;
  termsHref: string;
};

const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/byungsker/" },
  { id: "github", label: "GitHub", href: "https://github.com/byungsker" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/byungskerlab/" },
  { id: "threads", label: "Threads", href: "https://www.threads.com/@byungskerlab" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@byungsker" },
];

export function StudioFooter({ labels, locale, privacyHref, termsHref }: StudioFooterProps) {
  const capabilities = [
    { label: labels.offeringIdea, href: "https://kmong.com/gig/872145" },
    { label: labels.offeringAi, href: "https://kmong.com/gig/872140" },
    { label: labels.offeringApps, href: "https://kmong.com/gig/872341" },
    { label: labels.offeringAutomation, href: "https://lab.byungsker.com/services/order-dispatch-check/" },
    { label: labels.offeringWebsites, href: "https://kmong.com/gig/872349" },
  ];
  const studio = [
    { label: labels.developer, href: "https://lab.byungsker.com/#about" },
    { label: labels.portfolio, href: "https://lab.byungsker.com/portfolio/" },
    { label: labels.insights, href: "https://lab.byungsker.com/insight/" },
    { label: labels.process, href: "https://lab.byungsker.com/#process" },
    { label: labels.inquiry, href: "https://lab.byungsker.com/contact/" },
    { label: labels.personalPortfolio, href: "https://byungsker.com/" },
    { label: labels.devBlog, href: "https://blog.byungsker.com/" },
  ];
  const products = [
    { label: labels.book, href: `https://bookgolas.byungsker.com/${locale}` },
    { label: labels.baro, href: "https://baroguni.byungsker.com/" },
    { label: labels.jsonViewer, href: "https://json-animation-viewer.com/ko" },
    { label: labels.gyeot, href: "https://online-church-six.vercel.app/" },
    { label: labels.carouselMaker, href: "https://carousel.byungsker.com/" },
  ];

  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-intro">
          <a className="footer-brand" href="https://byungsker.com/" aria-label={labels.home}>
            <Image
              src="/brand/logo-byungskerlab-light.svg"
              alt={labels.home}
              width={184}
              height={56}
              unoptimized
            />
          </a>
          <p className="footer-tagline">{labels.companyTagline}</p>
        </div>
        <div className="footer-column" aria-labelledby="footer-capabilities-title">
          <h2 id="footer-capabilities-title">{labels.capabilities}</h2>
          {capabilities.map(({ label, href }) => (
            <a className="footer-item" key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
        </div>
        <div className="footer-column" aria-labelledby="footer-studio-title">
          <h2 id="footer-studio-title">{labels.studio}</h2>
          {studio.map(({ label, href }) => (
            <a className="footer-item" key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
        </div>
        <nav className="footer-column" aria-labelledby="footer-services-title">
          <h2 id="footer-services-title">{labels.services}</h2>
          {products.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          ))}
        </nav>
        <div className="footer-column footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">{labels.contact}</h2>
          <a href="mailto:help@byungsker.com">help@byungsker.com</a>
          <div className="footer-social" aria-label={labels.social}>
            {socialLinks.map(({ id, label, href }) => (
              <a key={id} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <use href={`/brand/studio-social.svg#${id}`} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <nav className="footer-policies" aria-label={labels.policies}>
          <a href={privacyHref}>{labels.privacy}</a>
          <a href={termsHref}>{labels.terms}</a>
        </nav>
        <p>© 2026 byungskerlab. All rights reserved.</p>
      </div>
    </footer>
  );
}
