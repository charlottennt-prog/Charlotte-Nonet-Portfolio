import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  X,
} from 'lucide-react';
import {
  getSelectedProjects,
  Language,
  RoutePath,
  SelectedProject,
} from '../data/portfolioData';
import { CharlieWidgetEmbed } from './CharlieWidgetEmbed';
import { EditorialImage } from './EditorialImage';
import { PodcastPlayer } from './PodcastPlayer';
import { StarburstIcon } from './StarburstIcon';

interface WorkSectionProps {
  lang: Language;
  onNavigate: (path: RoutePath, anchorId?: string) => void;
}

export function WorkSection({ lang, onNavigate }: WorkSectionProps) {
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeDocPage, setActiveDocPage] = useState(0);
  const [lightboxMediaMode, setLightboxMediaMode] = useState<'photo' | 'video' | 'pdf'>('photo');

  const projects = getSelectedProjects(lang);
  const voiceApp = projects[0];
  const amiVip = projects[1];
  const jonak = projects[2];
  const amiMarketing = projects[3];
  const saveProject = projects[4];

  const isFr = lang === 'fr';

  useEffect(() => {
    projects.forEach((project) => {
      project.attachment?.pages.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  const handleProjectClick = (
    project: SelectedProject,
    photoIndex = 0,
    initialMediaMode: 'photo' | 'video' | 'pdf' = 'photo',
  ) => {
    if (project.isCaseStudy) {
      onNavigate('/work/voice-app');
    } else {
      setActivePhotoIndex(photoIndex);
      setActiveDocPage(0);
      setLightboxMediaMode(initialMediaMode);
      setSelectedProject(project);
    }
  };

  const activeLightboxPhoto =
    selectedProject?.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery[activePhotoIndex] || selectedProject.gallery[0]
      : selectedProject
        ? {
            src: selectedProject.image,
            alt: selectedProject.imageAlt,
            position: selectedProject.imagePosition,
          }
        : null;

  return (
    <section id="work" className="relative flex-1 py-14 md:py-20 bg-light-surface grain-overlay overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Editorial Split Title */}
        <div className="flex items-center gap-4 sm:gap-6 mb-4 md:mb-6">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface uppercase whitespace-nowrap">
            SELECTED
          </h1>
          <div className="flex-1 h-px bg-light-on-surface" />
          <span className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface uppercase whitespace-nowrap">
            WORK
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-14 md:mb-16">
          <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
            {isFr
              ? 'Projets visuels de stages, podcast éditorial & prototype vocal interactif.'
              : 'Visual internship projects, editorial podcast & interactive voice prototype.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/parcours-academique')}
            className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <span>
              {isFr ? 'Parcours Académique' : 'Academic Background'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative">
          {/* Giant Pale Dusty Pink Starburst Backdrop */}
          <StarburstIcon
            variant="eight-point"
            className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] text-dusty-pink/80 pointer-events-none z-0"
          />

          {/* Row 1: Voice App (Featured) + AMI Paris VIP + Jonak (with Podcast) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 items-start">
            {/* 01: VOICE APP (FEATURED) */}
            <article id={`work-${voiceApp.id}`} className="md:col-span-5 md:mt-10 group scroll-mt-24">
              <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-2 mb-4">
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {voiceApp.indexLabel}
                </span>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                  {voiceApp.year}
                </span>
              </div>

              <div className="relative w-full overflow-hidden border border-light-outline-variant bg-[#82655A] mb-4">
                <CharlieWidgetEmbed />
                <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-off-white border-t border-light-outline-variant">
                  <span className="font-label text-[10px] tracking-wider uppercase text-chocolate">
                    {isFr ? 'Charlie — Assistant vocal' : 'Charlie — Live Assistant'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    {voiceApp.title}
                  </h2>
                  <span className="font-label text-label-sm uppercase text-light-secondary whitespace-nowrap shrink-0">
                    {voiceApp.category}
                  </span>
                </div>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <a
                    href={voiceApp.liveUrl || 'https://charlotte-s-assistant.vercel.app/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-b border-light-primary pb-1 text-light-primary uppercase hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-sm">
                      {isFr ? "[ OUVRIR L'APP COMPLÈTE ↗ ]" : '[ OPEN FULL APP ↗ ]'}
                    </span>
                  </a>
                </div>
              </div>
            </article>

            {/* 02: AMI PARIS VIP (Natural 3:4 Portrait) */}
            <article id={`work-${amiVip.id}`} className="md:col-span-3 md:col-start-6 group scroll-mt-24">
              <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-2 mb-4">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                  {amiVip.indexLabel}
                </span>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                  {amiVip.year}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleProjectClick(amiVip)}
                className="relative block w-full text-left overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest mb-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate"
                aria-label={amiVip.title}
              >
                <EditorialImage
                  src={amiVip.image}
                  alt={amiVip.imageAlt}
                  className={`w-full aspect-[3/4] object-cover ${amiVip.imagePosition || 'object-center'} transition-transform duration-500 ease-[var(--ease-surface-enter)] group-hover:scale-105`}
                />
                {amiVip.scriptAnnotation && (
                  <span className="pointer-events-none absolute bottom-1 left-3 font-script text-headline-md text-off-white drop-shadow-[0_1px_8px_rgba(20,17,16,0.75)]">
                    {amiVip.scriptAnnotation}
                  </span>
                )}
              </button>

              {amiVip.videoEmbedUrl && (
                <div className="mb-4 flex flex-col gap-1.5">
                  <div className="relative w-full aspect-video overflow-hidden border border-light-outline-variant bg-deep-black">
                    <iframe
                      src={amiVip.videoEmbedUrl}
                      title={`${amiVip.title} — Vidéo`}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleProjectClick(amiVip, 0, 'video')}
                      className="font-label text-[10px] uppercase text-chocolate/80 hover:text-chocolate underline underline-offset-4 cursor-pointer"
                    >
                      {isFr ? 'Agrandir la vidéo' : 'Expand video'}
                    </button>
                    {amiVip.videoUrl && (
                      <a
                        href={amiVip.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-label text-[10px] uppercase text-chocolate/80 hover:text-chocolate underline underline-offset-4"
                      >
                        <span>YouTube</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  {amiVip.title}
                </h2>
                <p className="font-label text-label-sm uppercase text-light-secondary">
                  {amiVip.category} • {amiVip.location}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleProjectClick(amiVip)}
                    className="inline-flex items-center gap-2 border-b border-light-primary pb-1 text-light-primary uppercase hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-sm">
                      {isFr ? '[ VOIR LE PROJET ↗ ]' : '[ VIEW PROJECT ↗ ]'}
                    </span>
                  </button>
                </div>
              </div>
            </article>

            {/* 03: JONAK (Natural 3:4 Portrait + Podcast) */}
            <article id={`work-${jonak.id}`} className="md:col-span-4 md:col-start-9 md:mt-14 group scroll-mt-24">
              <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-2 mb-4">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                  {jonak.indexLabel}
                </span>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                  {jonak.year}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleProjectClick(jonak)}
                className="relative block w-full text-left overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest mb-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate"
                aria-label={jonak.title}
              >
                <EditorialImage
                  src={jonak.image}
                  alt={jonak.imageAlt}
                  className={`w-full aspect-[3/4] object-cover ${jonak.imagePosition || 'object-center'} transition-transform duration-500 ease-[var(--ease-surface-enter)] group-hover:scale-105`}
                />
                {jonak.scriptAnnotation && (
                  <span className="pointer-events-none absolute bottom-1 right-3 font-script text-headline-sm text-off-white drop-shadow-[0_1px_6px_rgba(20,17,16,0.75)]">
                    {jonak.scriptAnnotation}
                  </span>
                )}
              </button>

              {jonak.audio && (
                <div className="mb-4">
                  <PodcastPlayer
                    src={jonak.audio.src}
                    title={jonak.audio.title}
                    subtitle={jonak.audio.subtitle}
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  {jonak.title}
                </h2>
                <p className="font-label text-label-sm uppercase text-light-secondary">
                  {jonak.category} • {jonak.location}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleProjectClick(jonak)}
                    className="inline-flex items-center gap-2 border-b border-light-primary pb-1 text-light-primary uppercase hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-sm">
                      {isFr ? '[ VOIR LE PROJET ↗ ]' : '[ VIEW PROJECT ↗ ]'}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Row 2: AMI Paris Marketing 360 Backstage PFW + SAVE Afrique du Sud Visual Gallery */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-8 items-start mt-16 md:mt-20">
            {/* 04: AMI PARIS MARKETING 360 (Natural 3:4 Portrait) */}
            <article
              id={`work-${amiMarketing.id}`}
              className="md:col-span-5 bg-dusty-pink/35 border border-light-outline-variant p-5 sm:p-6 group scroll-mt-24"
            >
              <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-2 mb-5">
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {amiMarketing.indexLabel}
                </span>
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {amiMarketing.year}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <button
                  type="button"
                  onClick={() => handleProjectClick(amiMarketing)}
                  className="sm:col-span-6 relative overflow-hidden border border-chocolate/20 bg-light-surface-container-lowest cursor-pointer text-left"
                  aria-label={amiMarketing.title}
                >
                  <EditorialImage
                    src={amiMarketing.image}
                    alt={amiMarketing.imageAlt}
                    className={`w-full aspect-[3/4] object-cover ${amiMarketing.imagePosition || 'object-top'} transition-transform duration-500 ease-[var(--ease-surface-enter)] group-hover:scale-105`}
                  />
                  {amiMarketing.scriptAnnotation && (
                    <span className="pointer-events-none absolute bottom-1 left-2.5 font-script text-headline-sm text-off-white drop-shadow-[0_1px_6px_rgba(20,17,16,0.75)]">
                      {amiMarketing.scriptAnnotation}
                    </span>
                  )}
                </button>

                <div className="sm:col-span-6 flex flex-col gap-3">
                  <h2 className="font-headline text-headline-sm text-chocolate">
                    {amiMarketing.title}
                  </h2>
                  <p className="font-label text-label-sm uppercase text-chocolate/75">
                    {amiMarketing.category} • {amiMarketing.location}
                  </p>
                  {amiMarketing.attachment && (
                    <button
                      type="button"
                      onClick={() => handleProjectClick(amiMarketing, 0, 'pdf')}
                      className="w-full bg-off-white border border-chocolate/25 px-3 py-2 flex items-center justify-between gap-2 text-left cursor-pointer hover:border-chocolate transition-colors group/pdf"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-chocolate shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="font-label text-[10px] uppercase tracking-wider text-chocolate block group-hover/pdf:underline">
                            {amiMarketing.attachment.title}
                          </span>
                          {amiMarketing.attachment.subtitle && (
                            <span className="font-body text-[11px] text-light-on-surface-variant block truncate">
                              {amiMarketing.attachment.subtitle}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="font-label text-[10px] uppercase text-chocolate shrink-0">
                        {isFr ? 'Lire ↗' : 'Read ↗'}
                      </span>
                    </button>
                  )}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleProjectClick(amiMarketing)}
                      className="font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isFr ? '[ VOIR LE PROJET ↗ ]' : '[ VIEW PROJECT ↗ ]'}
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* 05: SAVE AFRIQUE DU SUD (4-photo natural 3:4 visual series) */}
            {saveProject && (
              <article
                id={`work-${saveProject.id}`}
                className="md:col-span-7 bg-off-white border border-light-outline-variant p-5 sm:p-6 group scroll-mt-24"
              >
                <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-2 mb-5">
                  <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                    {saveProject.indexLabel}
                  </span>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                    {saveProject.year}
                  </span>
                </div>

                {saveProject.gallery && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                    {saveProject.gallery.map((photo, index) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => handleProjectClick(saveProject, index)}
                        className="relative overflow-hidden border border-light-outline-variant bg-light-surface-container cursor-pointer focus-visible:outline-2 focus-visible:outline-chocolate group/photo"
                        aria-label={`${saveProject.title} — ${index + 1}`}
                      >
                        <EditorialImage
                          src={photo.src}
                          alt={photo.alt}
                          className={`w-full aspect-[3/4] object-cover ${photo.position || 'object-center'} transition-transform duration-500 ease-[var(--ease-surface-enter)] group-hover/photo:scale-105`}
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex flex-col gap-1.5 max-w-xl">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="font-headline text-headline-sm text-light-on-surface">
                        {saveProject.title}
                      </h2>
                      <span className="font-script text-headline-sm text-chocolate">
                        {saveProject.scriptAnnotation}
                      </span>
                    </div>
                    <p className="font-label text-label-sm uppercase text-light-secondary">
                      {saveProject.category} • {saveProject.location}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleProjectClick(saveProject, 0)}
                      className="font-label text-label-sm uppercase text-light-primary border-b border-light-primary pb-0.5 hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap"
                    >
                      {isFr ? '[ GALERIE & DÉTAILS ↗ ]' : '[ GALLERY & DETAILS ↗ ]'}
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>

      {/* Editorial Project Visual Lightbox */}
      {selectedProject && activeLightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-deep-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={`bg-off-white border border-chocolate/25 w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 ${
              selectedProject.attachment && lightboxMediaMode === 'pdf'
                ? 'max-w-5xl'
                : 'max-w-4xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`bg-light-surface-container relative flex flex-col ${
                selectedProject.attachment && lightboxMediaMode === 'pdf'
                  ? 'md:col-span-7'
                  : 'md:col-span-6'
              }`}
            >
              {(selectedProject.videoEmbedUrl || selectedProject.attachment) && (
                <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-light-surface border-b border-light-outline-variant">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLightboxMediaMode('photo')}
                      className={`font-label text-[10px] uppercase px-2.5 py-1 border transition-colors cursor-pointer ${
                        lightboxMediaMode === 'photo'
                          ? 'bg-chocolate text-off-white border-chocolate'
                          : 'bg-off-white text-chocolate border-light-outline-variant hover:border-chocolate'
                      }`}
                    >
                      Photo
                    </button>
                    {selectedProject.videoEmbedUrl && (
                      <button
                        type="button"
                        onClick={() => setLightboxMediaMode('video')}
                        className={`font-label text-[10px] uppercase px-2.5 py-1 border transition-colors cursor-pointer ${
                          lightboxMediaMode === 'video'
                            ? 'bg-chocolate text-off-white border-chocolate'
                            : 'bg-off-white text-chocolate border-light-outline-variant hover:border-chocolate'
                        }`}
                      >
                        {isFr ? 'Vidéo' : 'Video'}
                      </button>
                    )}
                    {selectedProject.attachment && (
                      <button
                        type="button"
                        onClick={() => setLightboxMediaMode('pdf')}
                        className={`font-label text-[10px] uppercase px-2.5 py-1 border transition-colors cursor-pointer ${
                          lightboxMediaMode === 'pdf'
                            ? 'bg-chocolate text-off-white border-chocolate'
                            : 'bg-off-white text-chocolate border-light-outline-variant hover:border-chocolate'
                        }`}
                      >
                        {selectedProject.attachment.title}
                      </button>
                    )}
                  </div>
                  {selectedProject.videoUrl && (
                    <a
                      href={selectedProject.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-label text-[10px] uppercase text-chocolate underline underline-offset-4"
                    >
                      <span>{isFr ? 'Voir sur YouTube' : 'Watch on YouTube'}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.attachment && lightboxMediaMode === 'pdf' && (
                    <span className="font-label text-[10px] uppercase text-chocolate tabular-nums">
                      Page {activeDocPage + 1} / {selectedProject.attachment.pages.length}
                    </span>
                  )}
                </div>
              )}

              {selectedProject.videoEmbedUrl && lightboxMediaMode === 'video' ? (
                <div className="relative aspect-video md:flex-1 w-full bg-deep-black min-h-[280px]">
                  <iframe
                    src={selectedProject.videoEmbedUrl}
                    title={`${selectedProject.title} — Vidéo`}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ) : selectedProject.attachment && lightboxMediaMode === 'pdf' ? (
                <div
                  className="flex flex-col bg-light-surface-container select-none"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <div className="p-3 sm:p-4 flex justify-center bg-light-surface-container">
                    <div className="relative w-full aspect-[210/297] max-h-[65vh] mx-auto border border-light-outline-variant bg-white shadow-xs overflow-hidden">
                      {selectedProject.attachment.pages.map((pageSrc, pageIdx) => (
                        <img
                          key={pageSrc}
                          src={pageSrc}
                          alt={`${selectedProject.attachment!.title} — Page ${pageIdx + 1}`}
                          draggable={false}
                          onContextMenu={(e) => e.preventDefault()}
                          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-150 ${
                            pageIdx === activeDocPage
                              ? 'opacity-100 pointer-events-auto z-10'
                              : 'opacity-0 pointer-events-none z-0'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-light-surface border-t border-light-outline-variant relative z-20">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDocPage((prev) => Math.max(0, prev - 1));
                      }}
                      disabled={activeDocPage === 0}
                      className="inline-flex items-center gap-1 py-1.5 px-2 font-label text-[10px] uppercase text-chocolate disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed touch-manipulation"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isFr ? 'Précédent' : 'Previous'}</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {selectedProject.attachment.pages.map((_, pageIdx) => (
                        <button
                          key={pageIdx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveDocPage(pageIdx);
                          }}
                          aria-label={`Page ${pageIdx + 1}`}
                          className={`w-8 h-8 font-label text-[11px] border transition-colors cursor-pointer touch-manipulation ${
                            pageIdx === activeDocPage
                              ? 'bg-chocolate text-off-white border-chocolate'
                              : 'bg-off-white text-chocolate border-light-outline-variant hover:border-chocolate'
                          }`}
                        >
                          {pageIdx + 1}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveDocPage((prev) =>
                          Math.min(selectedProject.attachment!.pages.length - 1, prev + 1),
                        );
                      }}
                      disabled={activeDocPage === selectedProject.attachment.pages.length - 1}
                      className="inline-flex items-center gap-1 py-1.5 px-2 font-label text-[10px] uppercase text-chocolate disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed touch-manipulation"
                    >
                      <span>{isFr ? 'Suivant' : 'Next'}</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <EditorialImage
                    src={activeLightboxPhoto.src}
                    alt={activeLightboxPhoto.alt}
                    className={`w-full h-full object-cover ${activeLightboxPhoto.position || 'object-center'}`}
                  />
                  {selectedProject.scriptAnnotation && (
                    <span className="absolute bottom-4 left-4 font-script text-headline-md text-off-white drop-shadow-[0_2px_8px_rgba(20,17,16,0.75)]">
                      {selectedProject.scriptAnnotation}
                    </span>
                  )}
                </div>
              )}

              {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-2 p-3 bg-light-surface border-t border-light-outline-variant">
                  {selectedProject.gallery.map((thumb, idx) => (
                    <button
                      key={thumb.src}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`overflow-hidden border cursor-pointer transition-opacity ${
                        idx === activePhotoIndex
                          ? 'border-chocolate opacity-100'
                          : 'border-light-outline-variant opacity-60 hover:opacity-100'
                      }`}
                    >
                      <EditorialImage
                        src={thumb.src}
                        alt={thumb.alt}
                        className={`w-full aspect-[3/4] object-cover ${thumb.position || 'object-center'}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div
              className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                selectedProject.attachment && lightboxMediaMode === 'pdf'
                  ? 'md:col-span-5'
                  : 'md:col-span-6'
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
                  <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                    {selectedProject.indexLabel} · {selectedProject.year}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label={isFr ? "Fermer l'aperçu" : 'Close project preview'}
                    className="p-1.5 border border-light-outline-variant text-light-on-surface hover:border-chocolate hover:text-chocolate transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h3 className="font-display text-headline-lg-mobile text-light-on-surface">
                    {selectedProject.title}
                  </h3>
                  <p className="font-label text-label-sm uppercase text-light-secondary mt-1">
                    {selectedProject.category}
                    {selectedProject.location ? ` • ${selectedProject.location}` : ''}
                  </p>
                </div>

                <p className="font-body text-body-md text-chocolate italic">
                  {selectedProject.role}
                </p>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  {selectedProject.description}
                </p>

                {selectedProject.audio && (
                  <PodcastPlayer
                    src={selectedProject.audio.src}
                    title={selectedProject.audio.title}
                    subtitle={selectedProject.audio.subtitle}
                  />
                )}

                {selectedProject.attachment && (
                  <button
                    type="button"
                    onClick={() => setLightboxMediaMode('pdf')}
                    className="w-full bg-dusty-pink/35 border border-chocolate/25 p-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:border-chocolate transition-colors group/pdf-modal"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-chocolate shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <span className="font-label text-[10px] uppercase tracking-wider text-chocolate block group-hover/pdf-modal:underline">
                          {selectedProject.attachment.title}
                        </span>
                        {selectedProject.attachment.subtitle && (
                          <span className="font-body text-[11px] text-light-on-surface-variant block truncate">
                            {selectedProject.attachment.subtitle}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="font-label text-[10px] uppercase text-chocolate shrink-0">
                      {lightboxMediaMode === 'pdf'
                        ? `${activeDocPage + 1} / ${selectedProject.attachment.pages.length}`
                        : isFr
                          ? 'Lire'
                          : 'Read'}
                    </span>
                  </button>
                )}

                {selectedProject.cvBullets && (
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-1.5 border-t border-light-outline-variant pt-4">
                    {selectedProject.cvBullets.map((bullet) => (
                      <li key={bullet}>• {bullet}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-light-outline-variant pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    onNavigate('/parcours-academique');
                  }}
                  className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 cursor-pointer"
                >
                  <span>{isFr ? 'Parcours Académique' : 'Academic Background'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-chocolate cursor-pointer"
                >
                  {isFr ? 'Fermer' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
