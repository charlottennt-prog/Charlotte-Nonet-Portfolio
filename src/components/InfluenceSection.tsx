import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Play } from 'lucide-react';
import {
  getInfluenceItems,
  getInfluencePillars,
  Language,
  RoutePath,
} from '../data/portfolioData';
import { StarburstIcon } from './StarburstIcon';

interface InfluenceSectionProps {
  lang: Language;
  onNavigate: (path: RoutePath, anchorId?: string) => void;
}

type InfluenceFilter = 'all' | 'video' | 'collab';

const INFLUENCE_EMAIL = 'charlotte.nnt@gmail.com';

export function InfluenceSection({ lang, onNavigate }: InfluenceSectionProps) {
  const isFr = lang === 'fr';
  const [filter, setFilter] = useState<InfluenceFilter>('all');
  const [copied, setCopied] = useState(false);

  const handleCopyInfluenceEmail = async () => {
    try {
      await navigator.clipboard.writeText(INFLUENCE_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${INFLUENCE_EMAIL}`;
    }
  };

  const pillars = getInfluencePillars(lang);
  const items = getInfluenceItems(lang);
  const filteredItems =
    filter === 'all' ? items : items.filter((item) => item.type === filter);

  return (
    <section
      id="influence"
      className="relative flex-1 py-14 md:py-20 bg-light-surface grain-overlay overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Editorial Split Title */}
        <div className="flex items-center gap-4 sm:gap-6 mb-4 md:mb-6">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface uppercase whitespace-nowrap">
            INFLUENCE
          </h1>
          <div className="flex-1 h-px bg-light-on-surface" />
          <span className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface uppercase whitespace-nowrap">
            {isFr ? '& CRÉATION' : '& CONTENT'}
          </span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 mb-14 md:mb-16">
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            {isFr
              ? 'En parallèle de mon parcours en communication et marketing, je réalise des vidéos pour mes propres réseaux sociaux (mode, beauté, lifestyle & voyages) et développe des collaborations avec des marques.'
              : 'Alongside my studies and agency/luxury house internships, I produce short-form videos for my own social channels (fashion, beauty, lifestyle & travel) and collaborate with brands.'}
          </p>

          <a
            href={`mailto:${INFLUENCE_EMAIL}?subject=${encodeURIComponent(
              isFr ? 'Collaboration Influence — Charlotte Nonet' : 'Influence Collaboration — Charlotte Nonet',
            )}`}
            className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
          >
            <span>{INFLUENCE_EMAIL}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Editorial Pillars */}
        <div className="relative mb-16 md:mb-20">
          <StarburstIcon
            variant="eight-point"
            className="hidden md:block absolute -right-16 -top-24 w-[360px] h-[360px] text-dusty-pink/65 pointer-events-none z-0"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-light-outline-variant py-10">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                    {pillar.num} {pillar.title}
                  </span>
                  <span className="font-script text-headline-sm text-light-secondary leading-none">
                    {pillar.annotation}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Controls + Showcase Grid */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="font-label text-label-sm uppercase text-chocolate block">
              {isFr ? 'Vidéos & Collaborations' : 'Videos & Collaborations'}
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface mt-1">
              {isFr ? 'Quelques exemples de contenus' : 'A Few Content Examples'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={isFr ? 'Filtrer les contenus' : 'Filter content'}
            className="inline-flex items-center border border-light-outline-variant bg-off-white p-1 gap-1"
          >
            {(
              [
                { id: 'all', labelFr: `Tout (${items.length})`, labelEn: `All (${items.length})` },
                {
                  id: 'collab',
                  labelFr: `Collaborations (${items.filter((i) => i.type === 'collab').length})`,
                  labelEn: `Collaborations (${items.filter((i) => i.type === 'collab').length})`,
                },
                {
                  id: 'video',
                  labelFr: `Contenus perso (${items.filter((i) => i.type === 'video').length})`,
                  labelEn: `Personal (${items.filter((i) => i.type === 'video').length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 font-label text-[10px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-chocolate text-off-white'
                    : 'text-chocolate hover:bg-dusty-pink/40'
                }`}
              >
                {isFr ? tab.labelFr : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-4 border border-light-outline-variant bg-light-surface-container-lowest p-5"
            >
              <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-2">
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {item.indexLabel}
                </span>
                <span className="font-label text-[10px] uppercase text-light-on-surface-variant">
                  {item.format}
                </span>
              </div>

              {item.videoEmbedUrl ? (
                <div className="relative w-full aspect-[9/16] overflow-hidden border border-light-outline-variant bg-deep-black">
                  <iframe
                    src={item.videoEmbedUrl}
                    title={item.title}
                    loading="lazy"
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative w-full aspect-[9/16] border border-dashed border-chocolate/25 bg-dusty-pink/25 flex flex-col items-center justify-center p-6 text-center gap-4">
                  <StarburstIcon
                    variant="eight-point"
                    className="w-16 h-16 text-dusty-pink drop-shadow-[0_1px_2px_rgba(62,36,28,0.18)]"
                  />
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-wider text-chocolate">
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>{item.platform}</span>
                    </span>
                    <p className="font-body text-body-sm text-chocolate/80 italic">
                      {item.statusLabel}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-label text-label-sm uppercase text-light-secondary">
                  {item.platform} · {item.format}
                </p>
                {item.videoUrl && (
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-1 mt-1 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70"
                  >
                    <span>
                      {item.videoUrl.includes('tiktok.com')
                        ? isFr
                          ? 'Voir sur TikTok'
                          : 'Watch on TikTok'
                        : isFr
                          ? 'Voir la vidéo'
                          : 'Watch video'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Editorial Callout with Dedicated Influence Contact */}
        <div className="bg-dusty-pink/40 border border-chocolate/20 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-xl">
            <span className="font-script text-headline-sm text-chocolate leading-none">
              {isFr ? 'Contact Influence & Collaborations' : 'Influence & Partnerships Contact'}
            </span>
            <p className="font-body text-body-md text-chocolate/90">
              {isFr
                ? 'Pour toute demande de collaboration, campagne UGC ou partenariat marque :'
                : 'For brand partnerships, UGC campaigns, or social collaborations:'}
            </p>
            <span className="font-body text-body-md font-medium text-chocolate">
              {INFLUENCE_EMAIL}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <a
              href={`mailto:${INFLUENCE_EMAIL}?subject=${encodeURIComponent(
                isFr ? 'Collaboration Influence — Charlotte Nonet' : 'Influence Collaboration — Charlotte Nonet',
              )}`}
              className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              <span>{isFr ? 'Envoyer un email' : 'Send an email'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyInfluenceEmail}
              className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate/80 hover:text-chocolate transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFr ? 'Email copié' : 'Email copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFr ? "Copier l'email" : 'Copy email'}</span>
                </>
              )}
            </button>
            <a
              href="https://www.tiktok.com/@charlotte.nnt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              <span>TikTok @charlotte.nnt</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-light-on-surface border-b border-light-on-surface pb-0.5 hover:text-chocolate hover:border-chocolate transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{isFr ? 'Voir Selected Work' : 'View Selected Work'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
