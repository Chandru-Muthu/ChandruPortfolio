import { NAV_ITEMS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">© 2026 Chandru. Designed &amp; Built with passion.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href} className="footer-link">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
