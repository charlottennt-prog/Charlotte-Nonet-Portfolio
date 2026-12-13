export type Language = 'fr' | 'en';

export type RoutePath =
  | '/'
  | '/about'
  | '/work'
  | '/influence'
  | '/work/voice-app'
  | '/parcours-academique'
  | '/contact';

export const MEDIA = {
  runwayVideo: '/assets/aistudio/Charlotte_NONET_16x9_f134619a.mp4',
  runwayPoster: '/assets/aistudio/Charlotte_NONET_poster.jpg',
  amiRunwayPhoto: '/assets/aistudio/IMG_0677_d3bbfc1c.jpg',
  jonakShootPhoto: '/assets/aistudio/IMG_0802_1b7e7c3e.jpg',
  amiBackstagePhoto: '/assets/aistudio/IMG_6006_bc8337ac.jpg',
  jonakPodcast: '/assets/aistudio/NONET-Charlotte_bab764ac.MP3',
  cvDocumentPhoto: '/assets/aistudio/2026_MASTER_2__8f0be370.jpg',
  voiceAppHero: '/assets/aistudio/Capture_d_e_cran_2026-12-07_a__16.50.38_dc753114.png',
  voiceAppMockups: '/assets/aistudio/Capture_d_e_cran_2026-12-07_a__16.50.38_dc753114.png',
  chromeSilverBg:
    'https://lh3.googleusercontent.com/aida/ALJJyrAiwnegDclUfShc2UTVoPEn3o7Ky6x_wcSrkPXASKMOYy2npgu9_7Dk-XEwOp1tfKedIH5jfkrRqJuqkQshjEHSvMbARAGZJMFeYdCOg-IFwPywFBGtNiOBIlDv-woz3HULYlev24Ct3uWUeZ5WJki98-0Wj2isG9MoXAJHciDDqWFHMR6k7oFrMnrIj_inoRMQoc1rq2WdQYDsGRgH-Ea10SNqQ_BXtTSQ9CsHrHHk2vNF8hRb-YOjKfTH',
  charlottePortrait: '/assets/aistudio/IMG_9374_3c238939.jpg',
} as const;

export interface SelectedProject {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  year: string;
  location?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  gallery?: { src: string; alt: string; position?: string }[];
  audio?: {
    src: string;
    title: string;
    subtitle: string;
  };
  description: string;
  role: string;
  scriptAnnotation?: string;
  liveUrl?: string;
  videoEmbedUrl?: string;
  videoUrl?: string;
  attachment?: {
    title: string;
    subtitle?: string;
    pages: string[];
  };
  isCaseStudy?: boolean;
  cvBullets?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  filledDot: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  degree: string;
  videoEmbedUrl?: string;
  videoUrl?: string;
}

export interface SkillCategory {
  title: string;
  annotation: string;
  items: string[];
}

export function getSelectedProjects(lang: Language): SelectedProject[] {
  const isFr = lang === 'fr';
  return [
    {
      id: 'voice-app',
      indexLabel: isFr ? '01 — PROJET PHARE' : '01 — FEATURED',
      title: 'Voice App',
      category: isFr ? 'Concept UI/UX & Digital' : 'UI/UX & Digital Concept',
      year: '2026',
      image: MEDIA.voiceAppHero,
      imageAlt: isFr
        ? 'Voice App — Prototype d’assistant vocal personnel de Charlotte'
        : 'Voice App — Charlotte personal voice assistant prototype',
      description: isFr
        ? 'Concept d’assistant vocal personnel imaginé par Charlotte Nonet, présenté à travers une étude de cas UI/UX éditoriale et un prototype interactif en direct.'
        : 'A personal voice-first digital product concept by Charlotte Nonet, explored through an editorial UX/UI case study and live prototype.',
      role: isFr ? 'Concept Produit & Direction Créative' : 'Product Concept & Creative Direction',
      scriptAnnotation: 'Audio & Digital',
      liveUrl: 'https://charlotte-s-assistant.vercel.app/',
      isCaseStudy: true,
    },
    {
      id: 'ami-vip',
      indexLabel: isFr ? '02 — STAGE' : '02 — INTERNSHIP',
      title: isFr ? 'AMI Paris — Défilé & VIP' : 'AMI Paris — Runway & VIP',
      category: isFr ? 'Relations VIP & Événements' : 'VIP Relations & Events',
      year: '09/2025 – 02/2026',
      location: 'Paris',
      image: MEDIA.amiRunwayPhoto,
      imageAlt: 'AMI Paris runway show — Charlotte Nonet VIP & Célébrités',
      imagePosition: 'object-center',
      description: isFr
        ? 'Coordination des défilés, gestion du showroom VIP international et habillage des célébrités lors des temps forts de la maison.'
        : 'Runway show coordination, international VIP showroom sample sets management, and celebrity dressing & gifting during key house moments.',
      role: isFr
        ? 'Assistante VIP & Célébrités (Fr. & Inter.)'
        : 'VIP & Celebrity Assistant (Fr. & Inter.)',
      scriptAnnotation: 'Runway & VIP',
      videoEmbedUrl: 'https://www.youtube.com/embed/i2UJ1ZdUQjk?rel=0',
      videoUrl: 'https://youtu.be/i2UJ1ZdUQjk',
      cvBullets: isFr
        ? [
            'Gestion des demandes, envois et retours de shoppings',
            'Réception et envois internationaux des giftings célébrités',
            'Suivi et analyse des retombées célébrités',
            'Veille concurrentielle et propositions de nouveaux profils',
            'Gestion de la collection des différents bureaux VIP (envois et retours des samples sets)',
            'Soutien de différents projets évènementiels : défilés, lancements de collaborations, événements etc.',
          ]
        : [
            'Handling celebrity pull requests, dispatches, and returns',
            'Receiving and coordinating international celebrity gifting',
            'Tracking and analyzing celebrity media coverage and impact',
            'Competitive monitoring and scouting of new talent profiles',
            'Managing showroom collections across VIP offices (sample set dispatches and returns)',
            'Supporting major house events: runway shows, collaboration launches, and brand activations',
          ],
    },
    {
      id: 'jonak',
      indexLabel: isFr ? '03 — STAGE' : '03 — INTERNSHIP',
      title: isFr ? 'Jonak — Shootings & RP' : 'Jonak — Editorial & PR',
      category: isFr ? 'Éditorial, Influence & Audio' : 'Editorial, Influence & Audio',
      year: '09/2024 – 02/2025',
      location: 'Paris',
      image: MEDIA.jonakShootPhoto,
      imageAlt: 'Jonak backstage editorial shoot in Paris',
      imagePosition: 'object-center',
      audio: {
        src: MEDIA.jonakPodcast,
        title: 'Podcast',
        subtitle: isFr
          ? 'Épisode audio · Avec l’équipe marketing Jonak'
          : 'Audio episode · With the Jonak marketing team',
      },
      description: isFr
        ? 'Podcast immersif avec l’équipe marketing Jonak, shootings éditoriaux, création vidéo et campagnes presse & influence.'
        : 'Immersive podcast with the Jonak marketing team, editorial shoots, video creation, and press & influencer campaigns.',
      role: isFr ? 'Community Management & RP' : 'Community Management & PR',
      scriptAnnotation: 'Podcast & Shoot',
      cvBullets: isFr
        ? [
            'Modération et animation des réseaux sociaux',
            'Veille des tendances & gestion du contenu UGC',
            'Coordination avec Dresscode',
            'Suivi de la couverture médiatique & gestion des prêts de presse',
            'Veille des influenceurs émergents',
            'Coordination des giftings & gestion des envois aux influenceurs',
            'Création de contenu vidéo & shootings éditoriaux',
            "Rédaction d'articles de blog et création de newsletters",
            'Retouche photo (packshots)',
          ]
        : [
            'Social media moderation and daily community animation',
            'Trend monitoring & UGC content management',
            'Press agency coordination with Dresscode',
            'Media coverage tracking & press loan management',
            'Scouting emerging influencers and creators',
            'Influencer gifting coordination and dispatches',
            'Video content production & editorial shoots',
            'Blog article copywriting and newsletter creation',
            'Photo retouching (packshots)',
          ],
    },
    {
      id: 'ami-marketing',
      indexLabel: isFr ? '04 — STAGE' : '04 — INTERNSHIP',
      title: 'AMI Paris — Backstage PFW',
      category: isFr ? 'Marketing 360° & Fashion Week' : '360° Marketing & Fashion Week',
      year: '01/2024 – 02/2024',
      location: 'Paris',
      image: MEDIA.amiBackstagePhoto,
      imageAlt: 'AMI Paris backstage Paris Fashion Week',
      imagePosition: 'object-top',
      description: isFr
        ? 'Déploiement des assets de campagne sur les plateformes partenaires et soutien opérationnel en coulisses lors du défilé Paris Fashion Week.'
        : 'Campaign asset rollout across partner retail platforms and on-site backstage support during the Paris Fashion Week runway show.',
      role: isFr ? 'Stage — Marketing 360' : '360° Marketing Intern',
      scriptAnnotation: 'Backstage PFW',
      attachment: {
        title: 'INTERVIEW',
        subtitle: isFr
          ? 'Manon Artus · Marketing 360°'
          : 'Manon Artus · 360° Marketing',
        pages: [
          '/assets/aistudio/interview_page_1.jpg',
          '/assets/aistudio/interview_page_2.jpg',
          '/assets/aistudio/interview_page_3.jpg',
          '/assets/aistudio/interview_page_4.jpg',
        ],
      },
      cvBullets: isFr
        ? [
            "Construction stratégique d'opérations marketing",
            'Mise à jour des assets de campagne sur les pages des marques partenaires',
            'Mise en forme du calendrier marketing annuel',
            'Reports mensuels',
            'Benchmark de la concurrence et de cafés',
            'Proposition et simulation de produits dérivés',
            'Aide lors du défilé de la Fashion Week de Paris',
          ]
        : [
            'Strategic planning and construction of marketing operations',
            'Updating campaign assets across partner brand pages',
            'Structuring the annual marketing calendar',
            'Monthly performance reporting',
            'Competitive and lifestyle café benchmarking',
            'Merchandise concepts and product mockups',
            'On-site support during the Paris Fashion Week runway show',
          ],
    },
    {
      id: 'save',
      indexLabel: isFr ? '05 — BÉNÉVOLAT' : '05 — VOLUNTEERING',
      title: isFr ? 'SAVE — Projet Éducatif' : 'SAVE — Educational Project',
      category: isFr ? 'Impact & Transmission' : 'Impact & Education',
      year: '03/2024 & 06–07/2025',
      location: isFr ? 'Afrique du Sud' : 'South Africa',
      image: '/assets/aistudio/IMG_9848_2_ad041b66.jpg',
      imageAlt: isFr
        ? 'Charlotte avec un enfant de l’école SAVE en Afrique du Sud'
        : 'Charlotte with a student at SAVE school in South Africa',
      imagePosition: 'object-center',
      gallery: [
        {
          src: '/assets/aistudio/IMG_9848_2_ad041b66.jpg',
          alt: isFr
            ? 'Charlotte avec un enfant de l’école SAVE en Afrique du Sud'
            : 'Charlotte with a student at SAVE school in South Africa',
          position: 'object-center',
        },
        {
          src: '/assets/aistudio/IMG_9849_efb6e5a8.jpg',
          alt: isFr
            ? 'Activité créative et dessin avec les enfants'
            : 'Creative drawing workshop with students',
          position: 'object-top',
        },
        {
          src: '/assets/aistudio/IMG_9851_cedb0a6c.jpg',
          alt: isFr
            ? 'Moments de jeu dans la salle de classe SAVE'
            : 'Classroom activities at SAVE school',
          position: 'object-center',
        },
        {
          src: '/assets/aistudio/IMG_9850_446d6855.jpg',
          alt: isFr
            ? 'Charlotte et les enfants en extérieur lors du bénévolat SAVE'
            : 'Charlotte and students outdoors during the SAVE program',
          position: 'object-center',
        },
      ],
      description: isFr
        ? 'Ateliers créatifs, enseignement de l’anglais et accompagnement quotidien auprès des élèves de l’école SAVE en Afrique du Sud.'
        : 'Creative workshops, English lessons, and daily school support for children at the SAVE educational program in South Africa.',
      role: isFr ? 'Bénévolat — Projet éducatif' : 'Volunteer — Educational Project',
      scriptAnnotation: 'South Africa',
      cvBullets: isFr
        ? [
            "Cours d'anglais à des enfants",
            "Aide aux professeurs à la gestion de l'école",
            "Mise en place d'activités manuelles, sportives et culturelles favorisant le développement personnel",
          ]
        : [
            'Teaching English classes to children',
            'Assisting teachers with daily school operations',
            'Organizing creative crafts, sports, and cultural activities supporting personal development',
          ],
    },
  ];
}

export function getExperienceItems(lang: Language): ExperienceItem[] {
  const isFr = lang === 'fr';
  return [
    {
      id: 'ami-vip',
      company: 'AMI PARIS',
      role: isFr
        ? 'Stage – Assistante VIP & Célébrités (Fr. & Inter.)'
        : 'Internship – VIP & Celebrity Assistant (Fr. & Inter.)',
      period: '09/2025 – 02/2026',
      location: 'Paris',
      filledDot: true,
      bullets: isFr
        ? [
            'Gestion des demandes, envois et retours de shoppings',
            'Réception et envois internationaux des giftings célébrités',
            'Suivi et analyse des retombées célébrités',
            'Veille concurrentielle et propositions de nouveaux profils',
            'Gestion de la collection des différents bureaux VIP (envois et retours des samples sets)',
            'Soutien de différents projets évènementiels : défilés, lancements de collaborations, événements etc.',
          ]
        : [
            'Handling celebrity pull requests, dispatches, and returns',
            'Receiving and coordinating international celebrity gifting',
            'Tracking and analyzing celebrity media coverage and impact',
            'Competitive monitoring and scouting of new talent profiles',
            'Managing showroom collections across VIP offices (sample set dispatches and returns)',
            'Supporting major house events: runway shows, collaboration launches, and brand activations',
          ],
    },
    {
      id: 'save',
      company: 'SAVE',
      role: isFr ? 'Bénévolat – Projet éducatif' : 'Volunteering – Educational Project',
      period: '03/2024 & 06–07/2025',
      location: isFr ? 'Afrique du Sud' : 'South Africa',
      filledDot: false,
      bullets: isFr
        ? [
            "Cours d'anglais à des enfants",
            "Aide aux professeurs à la gestion de l'école",
            "Mise en place d'activités manuelles, sportives et culturelles favorisant le développement personnel",
          ]
        : [
            'Teaching English classes to children',
            'Assisting teachers with daily school operations',
            'Organizing creative crafts, sports, and cultural activities supporting personal development',
          ],
    },
    {
      id: 'jonak',
      company: 'JONAK',
      role: isFr
        ? 'Stage – Community Management & RP'
        : 'Internship – Community Management & PR',
      period: '09/2024 – 02/2025',
      location: 'Paris',
      filledDot: true,
      bullets: isFr
        ? [
            'Modération et animation des réseaux sociaux',
            'Veille des tendances & gestion du contenu UGC',
            'Coordination avec Dresscode',
            'Suivi de la couverture médiatique & gestion des prêts de presse',
            'Veille des influenceurs émergents',
            'Coordination des giftings & gestion des envois aux influenceurs',
            'Création de contenu vidéo & shootings éditoriaux',
            "Rédaction d'articles de blog et création de newsletters",
            'Retouche photo (packshots)',
          ]
        : [
            'Social media moderation and daily community animation',
            'Trend monitoring & UGC content management',
            'Press agency coordination with Dresscode',
            'Media coverage tracking & press loan management',
            'Scouting emerging influencers and creators',
            'Influencer gifting coordination and dispatches',
            'Video content production & editorial shoots',
            'Blog article copywriting and newsletter creation',
            'Photo retouching (packshots)',
          ],
    },
    {
      id: 'ami-marketing',
      company: 'AMI PARIS',
      role: isFr ? 'Stage – Marketing 360' : 'Internship – 360° Marketing',
      period: '01/2024 – 02/2024',
      location: 'Paris',
      filledDot: true,
      bullets: isFr
        ? [
            "Construction stratégique d'opérations marketing",
            'Mise à jour des assets de campagne sur les pages des marques partenaires',
            'Mise en forme du calendrier marketing annuel',
            'Reports mensuels',
            'Benchmark de la concurrence et de cafés',
            'Proposition et simulation de produits dérivés',
            'Aide lors du défilé de la Fashion Week de Paris',
          ]
        : [
            'Strategic planning and construction of marketing operations',
            'Updating campaign assets across partner brand pages',
            'Structuring the annual marketing calendar',
            'Monthly performance reporting',
            'Competitive and lifestyle café benchmarking',
            'Merchandise concepts and product mockups',
            'On-site support during the Paris Fashion Week runway show',
          ],
    },
  ];
}

export function getEducationItems(lang: Language): EducationItem[] {
  const isFr = lang === 'fr';
  return [
    {
      id: 'aichi',
      period: isFr ? 'Avril – Août 2026' : 'April – August 2026',
      institution: isFr
        ? 'Aichi Shukutoku University – Nagoya, Japon'
        : 'Aichi Shukutoku University – Nagoya, Japan',
      degree: isFr
        ? 'Échange universitaire en Communication et Médias'
        : 'University Exchange Program in Communication & Media',
      videoEmbedUrl: 'https://www.youtube.com/embed/C6uH4Yn2-PU?rel=0',
      videoUrl: 'https://youtu.be/C6uH4Yn2-PU',
    },
    {
      id: 'efap',
      period: '2022 – 2027',
      institution: 'EFAP – Paris, France',
      degree: isFr
        ? 'Master 2 en Communication & Marketing Stratégique — Programme en anglais'
        : 'Master 2 in Strategic Communication & Marketing — English Track',
    },
  ];
}

export function getSkillCategories(lang: Language): SkillCategory[] {
  const isFr = lang === 'fr';
  return [
    {
      title: 'Digital Design',
      annotation: 'Visual Craft',
      items: isFr
        ? [
            'Création de contenu pour mes réseaux sociaux',
            'Création de contenu vidéo',
            'Shootings éditoriaux',
            'Retouche photo (packshots)',
            'Newsletters & Articles de blog',
          ]
        : [
            'Content creation for my social media',
            'Video content creation',
            'Editorial shoots',
            'Photo retouching (packshots)',
            'Newsletters & Blog copywriting',
          ],
    },
    {
      title: 'UI / UX',
      annotation: 'Voice & Flows',
      items: isFr
        ? [
            'Concept Voice App (Charlie)',
            'Parcours utilisateurs & Wireframes',
            'Design d’interface',
            'Prototypage digital',
          ]
        : [
            'Voice App Concept (Charlie)',
            'User Flows & Wireframes',
            'Interface Design',
            'Digital Prototyping',
          ],
    },
    {
      title: 'Creative Direction',
      annotation: 'Fashion & Beauty',
      items: isFr
        ? [
            'Relations VIP & Célébrités',
            'Soutien Défilés & Événements (PFW)',
            "Relations Publiques & Marketing d'influence",
            'Activation de marque 360°',
          ]
        : [
            'VIP & Celebrity Relations',
            'Runway & Event Support (PFW)',
            'Public Relations & Influencer Marketing',
            '360° Brand Activation',
          ],
    },
    {
      title: 'Design Tools',
      annotation: 'Studio Suite',
      items: [
        'Adobe Photoshop',
        'Adobe Illustrator',
        'Adobe InDesign',
        'Microsoft Office Suite',
      ],
    },
    {
      title: 'Marketing & Strategy',
      annotation: '360° Vision',
      items: isFr
        ? [
            'Marketing 360° & Calendrier annuel',
            'Veille stratégique & Analyse concurrentielle',
            'Community Management & Contenu UGC',
            'Gestion de projets & Reports mensuels',
          ]
        : [
            '360° Marketing & Annual Calendar',
            'Strategic Monitoring & Competitive Analysis',
            'Community Management & UGC Content',
            'Project Management & Monthly Reporting',
          ],
    },
    {
      title: isFr ? 'Langues & Savoir-être' : 'Languages & Mindset',
      annotation: 'Mindset',
      items: isFr
        ? [
            'Français (Langue maternelle) · Anglais (B2)',
            'Espagnol (A2) · Japonais (A1)',
            "Esprit d'équipe, Curiosité & Créativité",
            "Capacité d'adaptation & Bon sens relationnel",
          ]
        : [
            'French (Native) · English (B2)',
            'Spanish (A2) · Japanese (A1)',
            'Team spirit, Curiosity & Creativity',
            'Adaptability & Strong interpersonal skills',
          ],
    },
  ];
}

export function getVoiceAppFlowSteps(lang: Language) {
  const isFr = lang === 'fr';
  return [
    {
      step: 1,
      label: isFr
        ? '01. [ Étape 1 du parcours — À compléter ]'
        : '01. [ User Flow Step 1 — Placeholder ]',
      icon: 'mic',
      caption: isFr
        ? '[Placeholder Étape 1 — Décrire le point d’entrée et l’activation vocale.]'
        : '[Flow Step 1 Placeholder — Describe entry point and voice activation flow once finalized.]',
      screenTitle: isFr ? 'Écran 01 — Entrée' : 'Screen 01 — Entry',
      screenCopy: isFr
        ? '[Annotation wireframe — État de déclenchement]'
        : '[Wireframe annotation placeholder — Entry / trigger state]',
    },
    {
      step: 2,
      label: isFr
        ? '02. [ Étape 2 du parcours — À compléter ]'
        : '02. [ User Flow Step 2 — Placeholder ]',
      icon: 'graphic_eq',
      caption: isFr
        ? '[Placeholder Étape 2 — Décrire l’état d’écoute et de réponse vocale.]'
        : '[Flow Step 2 Placeholder — Describe active voice interaction / feedback state once finalized.]',
      screenTitle: isFr ? 'Écran 02 — Interaction' : 'Screen 02 — Interaction',
      screenCopy: isFr
        ? '[Annotation wireframe — Écoute active / réponse]'
        : '[Wireframe annotation placeholder — Active listening / response state]',
    },
    {
      step: 3,
      label: isFr
        ? '03. [ Étape 3 du parcours — À compléter ]'
        : '03. [ User Flow Step 3 — Placeholder ]',
      icon: 'check_circle',
      caption: isFr
        ? '[Placeholder Étape 3 — Décrire l’écran de synthèse ou confirmation.]'
        : '[Flow Step 3 Placeholder — Describe completion / confirmation screen once finalized.]',
      screenTitle: isFr ? 'Écran 03 — Résultat' : 'Screen 03 — Output',
      screenCopy: isFr
        ? '[Annotation wireframe — Résumé / restitution]'
        : '[Wireframe annotation placeholder — Summary / output state]',
    },
  ];
}

export function getVoiceAppFeatures(lang: Language) {
  const isFr = lang === 'fr';
  return [
    {
      num: '01.',
      title: isFr ? '[ Fonctionnalité 01 — À compléter ]' : '[ Feature 01 — Placeholder ]',
      detail: isFr
        ? '[Description à compléter avec les fonctionnalités réelles de la Voice App.]'
        : '[Description placeholder — Add actual Voice App capability when ready.]',
    },
    {
      num: '02.',
      title: isFr ? '[ Fonctionnalité 02 — À compléter ]' : '[ Feature 02 — Placeholder ]',
      detail: isFr
        ? '[Description à compléter avec les fonctionnalités réelles de la Voice App.]'
        : '[Description placeholder — Add actual Voice App capability when ready.]',
    },
    {
      num: '03.',
      title: isFr ? '[ Fonctionnalité 03 — À compléter ]' : '[ Feature 03 — Placeholder ]',
      detail: isFr
        ? '[Description à compléter avec les fonctionnalités réelles de la Voice App.]'
        : '[Description placeholder — Add actual Voice App capability when ready.]',
    },
    {
      num: '04.',
      title: isFr ? '[ Fonctionnalité 04 — À compléter ]' : '[ Feature 04 — Placeholder ]',
      detail: isFr
        ? '[Description à compléter avec les fonctionnalités réelles de la Voice App.]'
        : '[Description placeholder — Add actual Voice App capability when ready.]',
    },
  ];
}

export interface InfluencePillar {
  num: string;
  title: string;
  annotation: string;
  description: string;
}

export interface InfluenceItem {
  id: string;
  type: 'video' | 'collab';
  indexLabel: string;
  title: string;
  platform: string;
  format: string;
  videoEmbedUrl?: string;
  videoUrl?: string;
  statusLabel: string;
}

export function getInfluencePillars(lang: Language): InfluencePillar[] {
  const isFr = lang === 'fr';
  return [
    {
      num: '01.',
      title: isFr ? 'Mode & Beauté' : 'Fashion & Beauty',
      annotation: 'GRWM & Looks',
      description: isFr
        ? 'Formats courts sur mes propres réseaux : looks du jour, routines beauté, tendances et sélections coups de cœur.'
        : 'Short-form videos on my social channels: outfit edits, beauty routines, trend curation, and daily favorites.',
    },
    {
      num: '02.',
      title: isFr ? 'Lifestyle & Voyages' : 'Lifestyle & Travel',
      annotation: 'Storytelling',
      description: isFr
        ? 'Vlogs immersifs, adresses culturelles et récits visuels de mes expériences entre Paris, le Japon et l’Afrique du Sud.'
        : 'Immersive vlogs, cultural spots, and visual diaries across Paris, Japan, and South Africa.',
    },
    {
      num: '03.',
      title: isFr ? 'Collaborations Marques' : 'Brand Collaborations',
      annotation: 'UGC & Campagnes',
      description: isFr
        ? 'Partenariats créatifs avec des marques : mises en scène produit, storytelling authentique et vidéos dédiées.'
        : 'Creative brand partnerships: product staging, authentic storytelling, and tailored short-form video campaigns.',
    },
  ];
}

export function getInfluenceItems(lang: Language): InfluenceItem[] {
  const isFr = lang === 'fr';
  return [
    {
      id: 'collab-courir',
      type: 'collab',
      indexLabel: '01 — COLLABORATION',
      title: isFr ? 'Collaboration — Courir' : 'Brand Collaboration — Courir',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7701259704160275745?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7701259704160275745',
      statusLabel: isFr ? 'Collaboration Courir' : 'Courir Collaboration',
    },
    {
      id: 'collab-gina-tricot',
      type: 'collab',
      indexLabel: '02 — COLLABORATION',
      title: isFr ? 'Collaboration — Gina Tricot' : 'Brand Collaboration — Gina Tricot',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7678777307846233376?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7678777307846233376',
      statusLabel: isFr ? 'Collaboration Gina Tricot' : 'Gina Tricot Collaboration',
    },
    {
      id: 'collab-3',
      type: 'collab',
      indexLabel: '03 — COLLABORATION',
      title: isFr ? 'Collaboration Marque 03' : 'Brand Collaboration 03',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7598897206069873942?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7598897206069873942',
      statusLabel: isFr ? 'Collaboration marque' : 'Brand collaboration',
    },
    {
      id: 'collab-4',
      type: 'collab',
      indexLabel: '04 — COLLABORATION',
      title: isFr ? 'Collaboration Marque 04' : 'Brand Collaboration 04',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7712395076160245025?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7712395076160245025',
      statusLabel: isFr ? 'Collaboration marque' : 'Brand collaboration',
    },
    {
      id: 'collab-5',
      type: 'collab',
      indexLabel: '05 — COLLABORATION',
      title: isFr ? 'Collaboration Marque 05' : 'Brand Collaboration 05',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7680135374861126945?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7680135374861126945',
      statusLabel: isFr ? 'Collaboration marque' : 'Brand collaboration',
    },
    {
      id: 'collab-6',
      type: 'collab',
      indexLabel: '06 — COLLABORATION',
      title: isFr ? 'Collaboration Marque 06' : 'Brand Collaboration 06',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7706818918198922529?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7706818918198922529',
      statusLabel: isFr ? 'Collaboration marque' : 'Brand collaboration',
    },
    {
      id: 'collab-7',
      type: 'collab',
      indexLabel: '07 — COLLABORATION',
      title: isFr ? 'Collaboration Marque 07' : 'Brand Collaboration 07',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7704395652796615969?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7704395652796615969',
      statusLabel: isFr ? 'Collaboration marque' : 'Brand collaboration',
    },
    {
      id: 'social-video-1',
      type: 'video',
      indexLabel: isFr ? '08 — RÉSEAUX PERSONNELS' : '08 — SOCIAL VIDEO',
      title: isFr ? 'Vidéo Réseaux 01' : 'Personal Video 01',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7718847150485998887?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7718847150485998887',
      statusLabel: isFr ? 'Vidéo personnelle' : 'Personal video',
    },
    {
      id: 'social-video-2',
      type: 'video',
      indexLabel: isFr ? '09 — RÉSEAUX PERSONNELS' : '09 — SOCIAL VIDEO',
      title: isFr ? 'Vidéo Réseaux 02' : 'Personal Video 02',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7699875991023308065?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7699875991023308065',
      statusLabel: isFr ? 'Vidéo personnelle' : 'Personal video',
    },
    {
      id: 'social-video-3',
      type: 'video',
      indexLabel: isFr ? '10 — RÉSEAUX PERSONNELS' : '10 — SOCIAL VIDEO',
      title: isFr ? 'Vidéo Réseaux 03' : 'Personal Video 03',
      platform: 'TikTok · @charlotte.nnt',
      format: '9:16 TikTok',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7635960608394956054?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/video/7635960608394956054',
      statusLabel: isFr ? 'Vidéo personnelle' : 'Personal video',
    },
    {
      id: 'social-photo-4',
      type: 'video',
      indexLabel: isFr ? '11 — RÉSEAUX PERSONNELS' : '11 — SOCIAL POST',
      title: isFr ? 'Carrousel Photo Réseaux' : 'Social Photo Carousel',
      platform: 'TikTok · @charlotte.nnt',
      format: 'TikTok Photo',
      videoEmbedUrl:
        'https://www.tiktok.com/player/v1/7359453537677413664?music_info=1&description=1&autoplay=0',
      videoUrl: 'https://www.tiktok.com/@charlotte.nnt/photo/7359453537677413664',
      statusLabel: isFr ? 'Post photo personnel' : 'Personal photo post',
    },
  ];
}

