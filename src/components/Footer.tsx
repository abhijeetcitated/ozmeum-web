import { Link } from 'react-router-dom';
import { SITE } from '../config';
import Logo from './Logo';

const LINKS = [
  { to: '/about', label: 'About' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms & refunds' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08]">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-fg-2">
            White-label cost calculators for SEO and web agencies. ${SITE.price} flat, invoiced after you approve staging.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-sm sm:items-end">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="text-fg-2 transition-colors hover:text-fg">
                {l.label}
              </Link>
            ))}
          </nav>
          <a href={`mailto:${SITE.contactEmail}`} className="font-mono text-fg-2 transition-colors hover:text-fg">
            {SITE.contactEmail}
          </a>
          <p className="text-fg-3">© {new Date().getFullYear()} Ozmeum · Founded by {SITE.founder}</p>
        </div>
      </div>
    </footer>
  );
}
