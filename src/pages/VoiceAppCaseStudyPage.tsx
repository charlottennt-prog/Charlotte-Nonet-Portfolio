import { useState } from 'react';
import { AudioLines, CheckCircle2, ExternalLink, Mic } from 'lucide-react';
import {
  getVoiceAppFeatures,
  getVoiceAppFlowSteps,
  Language,
  MEDIA,
} from '../data/portfolioData';
import { CharlieWidgetEmbed } from '../components/CharlieWidgetEmbed';
import { EditorialImage } from '../components/EditorialImage';
import { StarburstIcon } from '../components/StarburstIcon';

interface VoiceAppCaseStudyPageProps {
  lang: Language;
}

function StepIcon({ icon }: { icon: string }) {
  if (icon === 'mic') return <Mic className="w-5 h-5 text-chocolate shrink-0" aria-hidden="true" />;
  if (icon === 'graphic_eq') {
    return <AudioLines className="w-5 h-5 text-chocolate shrink-0" aria-hidden="true" />;
  }
  return <CheckCircle2 className="w-5 h-5 text-chocolate shrink-0" aria-hidden="true" />;
}

export function VoiceAppCaseStudyPage({ lang }: VoiceAppCaseStudyPageProps) {
  const isFr = lang === 'fr';
  const [activeFlowStep, setActiveFlowStep] = useState<number>(1);
  const [previewMode, setPreviewMode] = useState<'live' | 'mockups'>('live');
  const flowSteps = getVoiceAppFlowSteps(lang);
  const features = getVoiceAppFeatures(lang);
  const currentStep = flowSteps.find((s) => s.step === activeFlowStep) || flowSteps[0];

  return (
    <div className="flex flex-col flex-1">
      {/* 01 — PROJECT INTRODUCTION HERO */}
      <section className="py-16 md:py-24 max-w-7xl w-full mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <StarburstIcon className="w-4 h-4 text-chocolate" />
              <span className="font-label text-label-sm uppercase text-chocolate">
                {isFr ? 'Étude de Cas 01 • Produit Digital' : 'Case Study 01 • Digital Product'}
              </span>
            </div>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-surface">
              Voice App
            </h1>
            <p className="font-script text-script-lg-mobile md:text-script-lg text-chocolate -mt-4">
              Charlotte&apos;s Assistant
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t border-light-outline-variant pt-4">
            <div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                {isFr ? 'Rôle' : 'Role'}
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                {isFr ? 'Concept Produit & UI/UX' : 'Product Concept & UI/UX'}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                {isFr ? 'Année' : 'Year'}
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">
                2026
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant block">
                {isFr ? 'App en direct' : 'Live App'}
              </span>
              <a
                href="https://charlotte-s-assistant.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-body text-body-md text-chocolate underline hover:opacity-70 transition-opacity"
              >
                <span>{isFr ? 'Ouvrir' : 'Open Prototype'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Interactive Live App + Editorial Composition */}
        <div className="relative border border-light-outline-variant bg-light-surface-container-lowest p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="border border-light-outline-variant overflow-hidden bg-[#82655A]">
                <CharlieWidgetEmbed />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="bg-dusty-pink/85 border border-chocolate/25 p-6">
                <span className="font-label text-label-sm uppercase text-chocolate block mb-2">
                  {isFr ? '01 — Introduction du Projet' : '01 — Project Introduction'}
                </span>
                <p className="font-body text-body-md text-chocolate text-pretty">
                  {isFr
                    ? '[Placeholder Introduction — Insérer ici la présentation exacte, la cible et la vision produit de charlotte-s-assistant.vercel.app.]'
                    : "[Project Introduction Placeholder — Insert Charlotte's exact app pitch, target audience, and product vision for charlotte-s-assistant.vercel.app once finalized.]"}
                </p>
              </div>
              <a
                href="https://charlotte-s-assistant.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-2 font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-1 hover:opacity-70 transition-opacity"
              >
                <span>
                  {isFr
                    ? "Ouvrir le reste de l'application (charlotte-s-assistant.vercel.app)"
                    : 'Open full application (charlotte-s-assistant.vercel.app)'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02, 03, 04 — CONTEXT, PROBLEM STATEMENT & OBJECTIVES */}
      <section className="py-20 bg-light-surface-container border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <article className="flex flex-col gap-3 border-t border-light-on-surface pt-5">
            <span className="font-label text-label-sm uppercase text-chocolate">
              {isFr ? '02 — Contexte' : '02 — Context'}
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              {isFr ? 'Genèse du Projet' : 'Project Background'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {isFr
                ? '[Placeholder Contexte — Décrire le contexte culturel, créatif ou quotidien à l’origine de la Voice App.]'
                : '[Context Placeholder — Describe the cultural, creative, or everyday lifestyle context that inspired the Voice App.]'}
            </p>
          </article>

          <article className="flex flex-col gap-3 border-t border-light-on-surface pt-5">
            <span className="font-label text-label-sm uppercase text-chocolate">
              {isFr ? '03 — Problématique' : '03 — Problem Statement'}
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              {isFr ? 'Besoin Identifié' : 'Identified Need'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {isFr
                ? '[Placeholder Problématique — Détailler le besoin ou le point de friction identifié avant la conception.]'
                : '[Problem Statement Placeholder — Detail the specific user friction or need Charlotte identified prior to designing the experience.]'}
            </p>
          </article>

          <article className="flex flex-col gap-3 border-t border-light-on-surface pt-5">
            <span className="font-label text-label-sm uppercase text-chocolate">
              {isFr ? '04 — Objectifs' : '04 — Objectives'}
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              {isFr ? 'Enjeux Design' : 'Design Goals'}
            </h2>
            <ul className="font-body text-body-md text-light-on-surface-variant flex flex-col gap-1.5">
              <li>
                • {isFr ? '[Objectif 1 — Besoin utilisateur principal]' : '[Objective 1 Placeholder — Core user goal]'}
              </li>
              <li>
                • {isFr ? '[Objectif 2 — Direction artistique & éditoriale]' : '[Objective 2 Placeholder — Visual / editorial direction]'}
              </li>
              <li>
                • {isFr ? '[Objectif 3 — Ergonomie & interaction vocale]' : '[Objective 3 Placeholder — Interaction / usability target]'}
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* 05 & 06 — USER EXPERIENCE & DESIGN PROCESS (CHROME SILVER SECTION) */}
      <section className="py-20 bg-chrome-silver/65 border-b border-light-outline-variant relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-5">
              <span className="font-label text-label-sm uppercase text-chocolate">
                {isFr ? '05 — Expérience Utilisateur' : '05 — User Experience'}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-black mt-2 text-balance">
                {isFr ? 'Interaction & Rythme' : 'Interaction & Rhythm'}
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-center">
              <p className="font-body text-body-lg text-deep-black text-pretty">
                {isFr
                  ? "[Placeholder Expérience Utilisateur — Expliquer comment l'interface accompagne l'utilisateur lors de l'échange vocal.]"
                  : '[User Experience Placeholder — Explain how the interface guides the user through voice interaction and visual confirmation once details are ready.]'}
              </p>
            </div>
          </div>

          {/* 06 — DESIGN PROCESS */}
          <div className="border-t border-deep-black/20 pt-10">
            <span className="font-label text-label-sm uppercase text-chocolate block mb-6">
              {isFr ? '06 — Processus de Conception' : '06 — Design Process'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-off-white border border-deep-black/15 p-6 flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {isFr ? '01 — Découvrir' : '01 — Discover'}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {isFr
                    ? '[Placeholder — Recherche, inspirations et observations utilisateurs.]'
                    : '[Discover Placeholder — Research, inspirations, and user observations.]'}
                </p>
              </div>
              <div className="bg-off-white border border-deep-black/15 p-6 flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {isFr ? '02 — Structurer' : '02 — Structure'}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {isFr
                    ? '[Placeholder — Architecture, parcours utilisateurs et wireframes.]'
                    : '[Structure Placeholder — Architecture, user flows, and wireframes.]'}
                </p>
              </div>
              <div className="bg-off-white border border-deep-black/15 p-6 flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {isFr ? '03 — Direction Artistique' : '03 — Art Direction'}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {isFr
                    ? '[Placeholder — Typographie, palette et identité visuelle.]'
                    : '[Art Direction Placeholder — Typography, color palette, and visual identity.]'}
                </p>
              </div>
              <div className="bg-off-white border border-deep-black/15 p-6 flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-chocolate tabular-nums">
                  {isFr ? '04 — Prototyper' : '04 — Prototype'}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {isFr
                    ? '[Placeholder — Écrans finaux et déploiement interactif sur Vercel.]'
                    : '[Prototype Placeholder — High-fidelity screens and live Vercel build.]'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 & 08 — USER FLOWS & WIREFRAMES */}
      <section className="py-20 max-w-7xl w-full mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-label text-label-sm uppercase text-chocolate">
              {isFr ? '07 — Parcours Utilisateurs' : '07 — User Flows'}
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              {isFr ? 'Architecture du Parcours Principal' : 'Primary Journey Architecture'}
            </h2>
            <div className="flex flex-col gap-3">
              {flowSteps.map((flow) => {
                const isSelected = activeFlowStep === flow.step;
                return (
                  <button
                    key={flow.step}
                    type="button"
                    onClick={() => setActiveFlowStep(flow.step)}
                    className={`border p-4 flex items-center justify-between text-left transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-chocolate bg-dusty-pink/35 text-chocolate'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-chocolate/50'
                    }`}
                  >
                    <span className="font-body text-body-md">{flow.label}</span>
                    <StepIcon icon={flow.icon} />
                  </button>
                );
              })}
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant italic">
              {currentStep.caption}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-label text-label-sm uppercase text-chocolate">
              08 — Wireframes
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              {isFr ? 'Structure Basse Fidélité' : 'Low-Fidelity Screen Skeletons'}
            </h2>
            <div className="grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setActiveFlowStep(1)}
                aria-label="Wireframe Screen 01"
                className={`border border-dashed p-4 h-56 flex flex-col justify-between text-left transition-colors cursor-pointer ${
                  activeFlowStep === 1
                    ? 'border-chocolate bg-dusty-pink/25'
                    : 'border-light-outline bg-light-surface-container-low hover:border-chocolate/60'
                }`}
              >
                <div className="h-2 w-10 bg-light-outline-variant" />
                <div className="w-12 h-12 rounded-full border border-chocolate/70 mx-auto flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-dusty-pink border border-chocolate/50" />
                </div>
                <div className="h-6 w-full border border-light-outline-variant" />
              </button>

              <button
                type="button"
                onClick={() => setActiveFlowStep(2)}
                aria-label="Wireframe Screen 02"
                className={`border border-dashed p-4 h-56 flex flex-col justify-between text-left transition-colors cursor-pointer ${
                  activeFlowStep === 2
                    ? 'border-chocolate bg-dusty-pink/25'
                    : 'border-light-outline bg-light-surface-container-low hover:border-chocolate/60'
                }`}
              >
                <div className="h-2 w-12 bg-light-outline-variant" />
                <div className="flex flex-col gap-2">
                  <div className="h-2 w-full bg-light-outline-variant" />
                  <div className="h-2 w-4/5 bg-light-outline-variant" />
                  <div className="h-2 w-3/5 bg-chocolate/30" />
                </div>
                <div className="h-8 w-8 rounded-full border border-chocolate/70 mx-auto" />
              </button>

              <button
                type="button"
                onClick={() => setActiveFlowStep(3)}
                aria-label="Wireframe Screen 03"
                className={`border border-dashed p-4 h-56 flex flex-col justify-between text-left transition-colors cursor-pointer ${
                  activeFlowStep === 3
                    ? 'border-chocolate bg-dusty-pink/25'
                    : 'border-light-outline bg-light-surface-container-low hover:border-chocolate/60'
                }`}
              >
                <div className="h-2 w-10 bg-light-outline-variant" />
                <div className="h-16 border border-light-outline-variant p-2 flex flex-col justify-center gap-1.5">
                  <div className="h-1.5 w-3/4 bg-chocolate/40" />
                  <div className="h-1.5 w-1/2 bg-light-outline-variant" />
                </div>
                <div className="h-6 w-full bg-light-outline-variant" />
              </button>
            </div>
            <div className="border-t border-light-outline-variant pt-3 flex flex-wrap items-baseline justify-between gap-4">
              <span className="font-label text-label-sm uppercase text-chocolate">
                {currentStep.screenTitle}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {currentStep.screenCopy}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 09, 10, 11, 12 — INTERFACE DESIGN, MAIN FEATURES, FINAL SCREENS & KEY LEARNINGS */}
      <section className="py-20 bg-dusty-pink/25 border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-chocolate">
                {isFr ? "09 — Design d'Interface" : '09 — Interface Design'}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                {isFr ? 'Système Visuel & Typographie' : 'Visual System & Typography'}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {isFr
                  ? "[Placeholder Interface — Documenter le système visuel choisi pour la Voice App : typographie, espacements, couleurs et retours d'état vocal.]"
                  : '[Interface Design Placeholder — Document the visual system chosen for the Voice App: typography, spacing, color tokens, and audio state feedback.]'}
              </p>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase text-chocolate">
                {isFr ? '10 — Fonctionnalités Clés' : '10 — Main Features'}
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feat) => (
                  <li
                    key={feat.num}
                    className="bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-1"
                  >
                    <span className="font-body text-body-sm font-medium text-light-on-surface">
                      {feat.num} {feat.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {feat.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 11 — FINAL SCREENS & DEVICE MOCKUPS */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-label text-label-sm uppercase text-chocolate">
                {isFr ? '11 — Écrans Finaux & Aperçu en Direct' : '11 — Final Screens & Device Mockups'}
              </span>
              <div className="flex items-center gap-3">
                <div className="inline-flex border border-light-outline-variant bg-off-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewMode('mockups')}
                    className={`px-3 py-1 font-label text-label-sm uppercase cursor-pointer transition-colors ${
                      previewMode === 'mockups'
                        ? 'bg-dusty-pink text-chocolate'
                        : 'text-light-on-surface-variant hover:text-chocolate'
                    }`}
                  >
                    {isFr ? 'Maquettes' : 'Editorial Mockups'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('live')}
                    className={`px-3 py-1 font-label text-label-sm uppercase cursor-pointer transition-colors ${
                      previewMode === 'live'
                        ? 'bg-dusty-pink text-chocolate'
                        : 'text-light-on-surface-variant hover:text-chocolate'
                    }`}
                  >
                    {isFr ? 'App en Direct' : 'Live App Frame'}
                  </button>
                </div>
                <a
                  href="https://charlotte-s-assistant.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-sm uppercase text-chocolate border-b border-chocolate pb-0.5 hover:opacity-70 transition-opacity whitespace-nowrap"
                >
                  {isFr ? "Ouvrir l'App ↗" : 'Open Live App ↗'}
                </a>
              </div>
            </div>

            {previewMode === 'mockups' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <a
                  href="https://charlotte-s-assistant.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lg:col-span-8 border border-light-outline-variant bg-[#877165] p-3 relative block group"
                >
                  <EditorialImage
                    src={MEDIA.voiceAppMockups}
                    alt="Charlie — Charlotte Nonet's Voice Assistant"
                    className="w-full max-h-[520px] object-contain mx-auto transition-transform duration-500 ease-[var(--ease-surface-enter)] group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-5 left-6 bg-deep-black/75 text-off-white px-3 py-1 font-label text-label-sm uppercase">
                    charlotte-s-assistant.vercel.app ↗
                  </span>
                </a>
                <div className="lg:col-span-4 flex flex-col gap-6">
                  <a
                    href="https://charlotte-s-assistant.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-light-outline-variant bg-[#877165] p-3 lg:-translate-y-4 block group"
                  >
                    <EditorialImage
                      src={MEDIA.voiceAppHero}
                      alt="Voice App live preview"
                      className="w-full aspect-[4/3] object-cover object-center transition-transform duration-500 ease-[var(--ease-surface-enter)] group-hover:scale-[1.03]"
                    />
                  </a>
                  <div className="bg-off-white border border-chocolate/20 p-5">
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {isFr
                        ? "[Placeholder Écrans Finaux — Ajouter les légendes et notes d'interaction de la Voice App.]"
                        : '[Final Screens Placeholder — Add screen captions and interaction notes once Charlotte finalizes the case study copy.]'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col items-center gap-4">
                <div className="w-full max-w-md mx-auto border border-chocolate/30 bg-off-white rounded-[28px] overflow-hidden shadow-sm">
                  <div className="h-7 bg-warm-beige border-b border-light-outline-variant flex items-center justify-center">
                    <span className="font-label text-[10px] uppercase tracking-widest text-chocolate/75">
                      charlotte-s-assistant.vercel.app
                    </span>
                  </div>
                  <iframe
                    src="https://charlotte-s-assistant.vercel.app/"
                    title="Charlotte's Assistant Live Voice App"
                    className="w-full h-[640px] border-0 bg-off-white"
                    allow="microphone"
                  />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                  {isFr
                    ? "Si l'aperçu intégré est restreint par votre navigateur, "
                    : 'If the embedded preview is restricted by your browser, '}
                  <a
                    href="https://charlotte-s-assistant.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-chocolate underline"
                  >
                    {isFr
                      ? 'lancer la Voice App directement ↗'
                      : 'launch the live Voice App directly ↗'}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>

          {/* 12 — KEY LEARNINGS */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4">
              <span className="font-label text-label-sm uppercase text-chocolate">
                {isFr ? '12 — Enseignements Clés' : '12 — Key Learnings'}
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface mt-2">
                {isFr ? 'Retours & Prochaines Étapes' : 'Reflections & Next Steps'}
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {isFr
                  ? '[Placeholder Enseignements — Renseigner les principaux apprentissages, retours utilisateurs et prochaines évolutions.]'
                  : "[Key Learnings Placeholder — Insert Charlotte's actual project takeaways, user testing observations, and next iterations once available.]"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
