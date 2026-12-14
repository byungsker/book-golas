type StudioFooterLabels = {
  home: string;
  services: string;
  contact: string;
  policies: string;
  book: string;
  baro: string;
  gyeot: string;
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
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/byungsker_letter/" },
  { id: "threads", label: "Threads", href: "https://www.threads.com/@byungsker_letter" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@byungsker" },
];

export function StudioFooter({ labels, locale, privacyHref, termsHref }: StudioFooterProps) {
  const products = [
    { label: labels.book, href: `https://bookgolas.byungsker.com/${locale}` },
    { label: labels.baro, href: "https://baroguni.byungsker.com/" },
    { label: labels.gyeot, href: "https://online-church-six.vercel.app/" },
  ];

  return (
    <footer className="studio-footer">
      <div className="studio-footer__inner">
        <div className="studio-footer__main">
          <a className="studio-footer__brand" href="https://byungskerlab-website.vercel.app/" aria-label={labels.home}>
            <span className="studio-footer__logo" aria-hidden="true" />
          </a>

          <nav aria-labelledby="studio-footer-services">
            <h2 className="studio-footer__heading" id="studio-footer-services">{labels.services}</h2>
            <div className="studio-footer__service-list">
              {products.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
            </div>
          </nav>

          <nav className="studio-footer__contact" aria-labelledby="studio-footer-contact">
            <h2 className="studio-footer__heading" id="studio-footer-contact">{labels.contact}</h2>
            <a className="studio-footer__email" href="mailto:extreme0728@gmail.com">extreme0728@gmail.com</a>
            <div className="studio-footer__social-list">
              {socialLinks.map(({ id, label, href }) => (
                <a key={id} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
                    <use href={`/brand/studio-social.svg#${id}`} />
                  </svg>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="studio-footer__bottom">
          <nav className="studio-footer__policies" aria-label={labels.policies}>
            <a href={privacyHref}>{labels.privacy}</a>
            <a href={termsHref}>{labels.terms}</a>
          </nav>
          <small className="studio-footer__copyright">© 2026 byungskerlab. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
