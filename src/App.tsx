import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InfluenceSection } from './components/InfluenceSection';
import { VideoHero } from './components/VideoHero';
import { WorkSection } from './components/WorkSection';
import { Language, RoutePath } from './data/portfolioData';
import { VoiceAppCaseStudyPage } from './pages/VoiceAppCaseStudyPage';

const LANG_STORAGE_KEY = 'charlotte_portfolio_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'fr';
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (saved === 'en' || saved === 'fr') return saved;
  return 'fr';
}

function getInitialRoute(): RoutePath {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (hash.includes('/work/voice-app')) return '/work/voice-app';
  if (hash.includes('/work')) return '/work';
  if (hash.includes('/influence')) return '/influence';
  if (hash.includes('/parcours-academique') || hash.includes('/education')) {
    return '/parcours-academique';
  }
  if (hash.includes('/about')) return '/about';
  if (hash.includes('/contact')) return '/contact';

  const pathname = window.location.pathname;
  if (pathname === '/work/voice-app') return '/work/voice-app';
  if (pathname === '/work') return '/work';
  if (pathname === '/influence') return '/influence';
  if (pathname === '/parcours-academique' || pathname === '/education') {
    return '/parcours-academique';
  }
  if (pathname === '/about') return '/about';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(getInitialRoute);
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    }
  }, []);

  const navigate = useCallback((path: RoutePath, anchorId?: string) => {
    setCurrentPath(path);
    const nextHash = path === '/' ? '#/' : `#${path}`;
    window.history.pushState(null, '', nextHash);

    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const isFr = lang === 'fr';
    const titles: Record<RoutePath, string> = {
      '/': isFr
        ? 'Charlotte Nonet — Portfolio Créatif'
        : 'Charlotte Nonet — Creative Portfolio',
      '/about': isFr
        ? 'À propos — Charlotte Nonet'
        : 'About — Charlotte Nonet',
      '/work': 'Selected Work — Charlotte Nonet',
      '/influence': 'Influence — Charlotte Nonet',
      '/work/voice-app': isFr
        ? 'Voice App Étude de Cas — Charlotte Nonet'
        : 'Voice App Case Study — Charlotte Nonet',
      '/parcours-academique': isFr
        ? 'Parcours Académique — Charlotte Nonet'
        : 'Academic Background — Charlotte Nonet',
      '/contact': 'Contact — Charlotte Nonet',
    };
    document.title = titles[currentPath];
  }, [currentPath, lang]);

  useEffect(() => {
    const onRouteChange = () => {
      setCurrentPath(getInitialRoute());
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header
        currentPath={currentPath}
        lang={lang}
        onLanguageChange={handleLanguageChange}
        onNavigate={navigate}
      />

      <main className="flex-1 flex flex-col">
        {currentPath === '/' && <VideoHero lang={lang} onNavigate={navigate} />}
        {currentPath === '/about' && <AboutSection lang={lang} />}
        {currentPath === '/work' && <WorkSection lang={lang} onNavigate={navigate} />}
        {currentPath === '/influence' && <InfluenceSection lang={lang} onNavigate={navigate} />}
        {currentPath === '/work/voice-app' && <VoiceAppCaseStudyPage lang={lang} />}
        {currentPath === '/parcours-academique' && (
          <EducationSection lang={lang} onNavigate={navigate} />
        )}
        {currentPath === '/contact' && <ContactSection lang={lang} />}
      </main>

      {currentPath !== '/' && (
        <Footer currentPath={currentPath} lang={lang} onNavigate={navigate} />
      )}
    </div>
  );
}
