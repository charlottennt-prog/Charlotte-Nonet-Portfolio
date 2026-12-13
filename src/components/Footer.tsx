import { Language, RoutePath } from '../data/portfolioData';

interface FooterProps {
  currentPath?: RoutePath;
  lang: Language;
  onNavigate?: (path: RoutePath) => void;
}

export function Footer({ currentPath, lang, onNavigate }: FooterProps) {
  const isCaseStudy = currentPath === '/work/voice-app';

  return (
    <footer className="bg-light-surface border-t border-light-outline-variant py-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate?.('/')}
          className="font-label text-label-sm uppercase text-light-on-surface hover:text-chocolate transition-colors cursor-pointer"
        >
          CHARLOTTE NONET
        </button>

        <p className="font-body text-body-sm text-light-on-surface-variant text-center">
          {lang === 'fr'
            ? 'Portfolio Créatif & Digital • © 2026'
            : 'Digital Creative Portfolio • © 2026'}
        </p>

        {isCaseStudy && onNavigate ? (
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity cursor-pointer"
          >
            Contact
          </button>
        ) : (
          <div className="flex items-center gap-6">
            <a
              href="mailto:charlotte.nonet@efap.com"
              className="font-label text-label-sm uppercase text-light-on-surface hover:text-chocolate transition-colors"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/charlotte-nonet"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-sm uppercase text-light-on-surface hover:text-chocolate transition-colors"
            >
              LinkedIn
            </a>
          </div>
        )}
      </div>
    </footer>
  );
}
