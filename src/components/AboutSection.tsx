import { getSkillCategories, Language, MEDIA } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface AboutSectionProps {
  lang: Language;
}

const CHARLOTTE_LETTERS = [
  { char: 'C', transform: '-rotate-12 translate-y-1' },
  { char: 'H', transform: 'rotate-6 -translate-y-1' },
  { char: 'A', transform: '-rotate-6 translate-y-0.5' },
  { char: 'R', transform: 'rotate-12 -translate-y-1.5' },
  { char: 'L', transform: '-rotate-6 translate-y-0.5' },
  { char: 'O', transform: 'rotate-6 -translate-y-1' },
  { char: 'T', transform: '-rotate-12 translate-y-0.5' },
  { char: 'T', transform: 'rotate-6 -translate-y-0.5' },
  { char: 'E', transform: '-rotate-3 translate-y-1' },
];

export function AboutSection({ lang }: AboutSectionProps) {
  const isFr = lang === 'fr';
  const skillCategories = getSkillCategories(lang);

  return (
    <div id="about" className="flex-1 flex flex-col">
      {/* 06 — ABOUT CHARLOTTE (BRUSHED CHROME SILVER SPLIT-SCREEN) */}
      <section className="relative py-20 md:py-28 bg-chrome-silver overflow-hidden border-b border-light-outline-variant">
        <img
          src={MEDIA.chromeSilverBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-off-white/30 via-transparent to-deep-black/10 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-black">
                {isFr ? 'BONJOUR, MOI C’EST' : "HI, I'M"}
              </h1>
              <div className="flex items-center gap-1.5 flex-wrap" aria-label="Charlotte">
                {CHARLOTTE_LETTERS.map((item, idx) => (
                  <span
                    key={idx}
                    className={`w-9 h-9 rounded-full bg-off-white border border-deep-black/25 inline-flex items-center justify-center font-label text-label-lg text-deep-black shadow-xs transition-transform duration-200 hover:scale-110 ${item.transform}`}
                  >
                    {item.char}
                  </span>
                ))}
              </div>
            </div>

            <p className="font-body text-body-lg text-deep-black max-w-prose text-pretty">
              {isFr
                ? "Étudiante en Master 2 de Communication & Marketing Stratégique à l'EFAP Paris. Après plusieurs expériences dans l'univers de la mode chez AMI Paris et Jonak, je développe mes compétences créatives et stratégiques vers le secteur de la beauté et des cosmétiques."
                : 'Master 2 student in Strategic Communication & Marketing at EFAP Paris. Following hands-on experiences in the fashion industry at AMI Paris and Jonak, I am expanding my creative and strategic skillset into the beauty and cosmetics sector.'}
            </p>

            <p className="font-body text-body-md text-chocolate max-w-prose text-pretty italic bg-dusty-pink/45 border border-chocolate/15 p-4">
              {isFr
                ? "« Je recherche un stage de fin d'étude de 6 mois en communication et marketing à partir d'avril ou juillet 2027. »"
                : '“I am looking for a 6-month end-of-studies internship in communication and marketing starting April or July 2027.”'}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-body text-body-sm text-deep-black">
              <span>EFAP Paris M2</span>
              <span aria-hidden="true">·</span>
              <span>{isFr ? 'Mode & Beauté' : 'Fashion & Beauty'}</span>
              <span aria-hidden="true">·</span>
              <span>{isFr ? 'Échange Nagoya 2026' : 'Nagoya Exchange 2026'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-chocolate">
                {isFr ? 'Stage 6 mois — Avril ou Juillet 2027' : '6-Month Internship — April or July 2027'}
              </span>
            </div>
          </div>

          {/* Paperclipped Polaroid Portrait in Black & White (no name/caption overlay) */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative bg-off-white p-4 pb-12 border border-deep-black/15 rotate-2 hover:rotate-0 transition-transform duration-500 ease-[var(--ease-surface-enter)] max-w-xs w-full shadow-sm">
              {/* Metallic Paperclip overlapping the top-right edge of the photo */}
              <svg
                className="w-9 h-16 text-[#8E949E] drop-shadow-[0_2px_3px_rgba(20,17,16,0.35)] absolute -top-4 right-7 z-20 pointer-events-none rotate-6"
                viewBox="0 0 32 56"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M22 14V40C22 45.5 17.5 50 12 50C6.5 50 2 45.5 2 40V12C2 5.4 7.4 0 14 0C20.6 0 26 5.4 26 12V36C26 39.3 23.3 42 20 42C16.7 42 14 39.3 14 36V14" />
              </svg>

              <div className="relative overflow-hidden z-10 bg-light-surface-container">
                <EditorialImage
                  src={MEDIA.charlottePortrait}
                  alt="Portrait de Charlotte Nonet"
                  className="w-full aspect-square object-cover object-[50%_24%] grayscale contrast-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — SKILLS & CREATIVE APPROACH (WHAT I DO) */}
      <section className="flex-1 py-20 md:py-24 bg-light-surface grain-overlay">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-2 flex md:items-center md:justify-center">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface uppercase tracking-wider md:-rotate-90 md:whitespace-nowrap">
              {isFr ? 'CE QUE JE FAIS' : 'WHAT I DO'}
            </h2>
          </div>

          <div className="md:col-span-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="flex flex-col gap-3 border-t border-light-outline-variant pt-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-label text-label-lg uppercase text-chocolate">
                    {category.title}
                  </h3>
                  <span className="font-script text-headline-sm text-light-secondary leading-none">
                    {category.annotation}
                  </span>
                </div>
                <ul className="font-body text-body-md text-light-on-surface-variant flex flex-col gap-1.5">
                  {category.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
