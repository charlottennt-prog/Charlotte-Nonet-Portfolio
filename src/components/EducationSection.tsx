import { ArrowUpRight } from 'lucide-react';
import {
  getEducationItems,
  Language,
  RoutePath,
} from '../data/portfolioData';

interface EducationSectionProps {
  lang: Language;
  onNavigate: (path: RoutePath) => void;
}

export function EducationSection({ lang, onNavigate }: EducationSectionProps) {
  const isFr = lang === 'fr';
  const education = getEducationItems(lang);

  return (
    <section id="parcours-academique" className="flex-1 py-14 md:py-20 bg-light-surface-container">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-on-surface pb-6 mb-14 md:mb-16">
          <div>
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {isFr
                ? 'Formation, Compétences, Logiciels & Langues'
                : 'Studies, Skills, Software & Languages'}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface mt-1">
              {isFr ? 'PARCOURS ACADÉMIQUE' : 'ACADEMIC BACKGROUND'}
            </h1>
          </div>
          <span className="font-body text-body-md text-chocolate italic">
            EFAP Paris · Master 2 (2022 – 2027)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left 7 Cols: Education Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-label text-label-lg uppercase text-chocolate border-b border-light-outline-variant pb-2">
              {isFr ? 'Parcours Universitaire' : 'University Studies'}
            </h2>

            <div className="flex flex-col gap-6 border-l border-light-outline-variant pl-6 ml-1.5">
              {education.map((edu, index) => (
                <article
                  key={edu.id}
                  className="relative bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-2"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full absolute -left-[30px] top-7 ring-4 ring-light-surface-container ${
                      index === 0
                        ? 'bg-dusty-pink border border-chocolate'
                        : 'bg-chocolate'
                    }`}
                  />
                  <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                    {edu.period}
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {edu.institution}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {edu.degree}
                  </p>
                  {edu.videoEmbedUrl && (
                    <div className="mt-3 flex flex-col gap-2">
                      <div className="relative w-full aspect-video overflow-hidden border border-light-outline-variant bg-deep-black">
                        <iframe
                          src={edu.videoEmbedUrl}
                          title={`${edu.institution} — Vidéo`}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                      {edu.videoUrl && (
                        <a
                          href={edu.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="self-end inline-flex items-center gap-1 font-label text-[10px] uppercase text-chocolate/80 hover:text-chocolate underline underline-offset-4"
                        >
                          <span>{isFr ? 'Voir sur YouTube' : 'Watch on YouTube'}</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Software, Languages & Interests */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4">
              <h2 className="font-label text-label-lg uppercase text-chocolate border-b border-light-outline-variant pb-2">
                {isFr ? 'Logiciels, Langues & Intérêts' : 'Software, Languages & Interests'}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                <strong className="text-light-on-surface font-medium block mb-1">
                  {isFr ? 'Maîtrise des logiciels' : 'Software'}
                </strong>
                Microsoft Office Suite, Adobe Creative Suite (Photoshop, Illustrator, InDesign)
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                <strong className="text-light-on-surface font-medium block mb-1">
                  {isFr ? 'Langues' : 'Languages'}
                </strong>
                {isFr
                  ? 'Français (Langue maternelle), Anglais (niveau B2), Espagnol (niveau A2), Japonais (niveau A1)'
                  : 'French (Native), English (B2), Spanish (A2), Japanese (A1)'}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                <strong className="text-light-on-surface font-medium block mb-1">
                  {isFr ? "Centres d'intérêt" : 'Interests'}
                </strong>
                {isFr
                  ? 'Mode & beauté, Lifestyle & créativité, Culture & voyages'
                  : 'Fashion & beauty, Lifestyle & creativity, Culture & travel'}
              </p>
            </div>

            <div className="bg-dusty-pink/45 border border-chocolate/20 p-6 flex flex-col gap-3">
              <span className="font-script text-headline-sm text-chocolate leading-none">
                {isFr ? 'Projets & Stages' : 'Projects & Internships'}
              </span>
              <p className="font-body text-body-sm text-chocolate/90">
                {isFr
                  ? 'Découvrez mes réalisations visuelles et missions chez AMI Paris, Jonak, SAVE et mon assistant vocal Charlie.'
                  : 'Explore my visual projects and internship missions at AMI Paris, Jonak, SAVE, and my voice assistant Charlie.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/work')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity cursor-pointer"
              >
                <span>{isFr ? 'Voir Selected Work' : 'View Selected Work'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
