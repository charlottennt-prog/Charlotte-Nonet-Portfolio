import { ArrowLeft } from 'lucide-react';
import { Language, RoutePath } from '../data/portfolioData';
import { StarburstIcon } from './StarburstIcon';

interface HeaderProps {
  currentPath: RoutePath;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (path: RoutePath, anchorId?: string) => void;
}

const NAV_ITEMS: { path: RoutePath; labelFr: string; labelEn: string }[] = [
  { path: '/about', labelFr: 'À PROPOS', labelEn: 'ABOUT' },
  { path: '/work', labelFr: 'WORK', labelEn: 'WORK' },
  { path: '/influence', labelFr: 'INFLUENCE', labelEn: 'INFLUENCE' },
  {
    path: '/parcours-academique',
    labelFr: 'PARCOURS ACADÉMIQUE',
    labelEn: 'ACADEMIC BACKGROUND',
  },
  { path: '/contact', labelFr: 'CONTACT', labelEn: 'CONTACT' },
];

export function Header({
  currentPath,
  lang,
  onLanguageChange,
  onNavigate,
}: HeaderProps) {
  const isHome = currentPath === '/';
  const isCaseStudy = currentPath === '/work/voice-app';

  return (
    <header
      className={`${
        isHome ? 'fixed' : 'sticky'
      } top-0 inset-x-0 z-40 transition-colors duration-300 ${
        isHome
          ? 'bg-transparent border-b border-transparent'
          : 'bg-light-surface/95 backdrop-blur-xs border-b border-light-outline-variant'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-4 md:py-5 flex items-center justify-between gap-3 sm:gap-5">
        {isCaseStudy ? (
          <button
            type="button"
            onClick={() => onNavigate('/work')}
            className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-light-on-surface hover:text-chocolate transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate focus-visible:outline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'fr' ? 'Retour aux projets' : 'Back to Work'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-deep-black hover:text-chocolate transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate focus-visible:outline-offset-4"
            aria-label="Charlotte Nonet Home"
          >
            <StarburstIcon className="w-5 h-5 text-dusty-pink drop-shadow-[0_0_1px_rgba(62,36,28,0.65)] shrink-0" />
            <span className="font-label text-label-sm uppercase tracking-widest hidden lg:inline">
              CHARLOTTE NONET
            </span>
          </button>
        )}

        <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Primary Navigation" className="flex items-center gap-3 sm:gap-5 flex-wrap justify-end">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path === '/work' && isCaseStudy);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => onNavigate(item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 font-label text-[10px] sm:text-label-sm uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate focus-visible:outline-offset-4 ${
                    isActive
                      ? 'text-chocolate font-medium after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-chocolate'
                      : isHome
                      ? 'text-deep-black hover:text-chocolate'
                      : 'text-light-on-surface hover:text-chocolate'
                  }`}
                >
                  {lang === 'fr' ? item.labelFr : item.labelEn}
                </button>
              );
            })}
          </nav>

          {/* Language Switcher FR / EN */}
          <div
            role="group"
            aria-label={lang === 'fr' ? 'Choisir la langue' : 'Select language'}
            className="inline-flex items-center border border-chocolate/30 bg-off-white/80 backdrop-blur-xs shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-2 py-1 font-label text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                lang === 'fr'
                  ? 'bg-chocolate text-off-white'
                  : 'text-chocolate hover:bg-dusty-pink/60'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 font-label text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-chocolate text-off-white'
                  : 'text-chocolate hover:bg-dusty-pink/60'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
