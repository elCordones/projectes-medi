import { defineConfig } from 'vitepress';

// Detecció automàtica de la ruta base per a GitHub Pages (ex: /portal-medi/) i entorn local (/)
const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : '';
const isUserOrOrgSite = repoName.endsWith('.github.io');
const base = process.env.VITEPRESS_BASE || (process.env.GITHUB_ACTIONS && repoName && !isUserOrOrgSite ? `/${repoName}/` : '/');

export default defineConfig({
  title: 'Portal Medi · SdA Hub',
  description: 'Hub docent de Projectes i Situacions d\'Aprenentatge de Coneixement del Medi — Cicle Superior (Decret 175/2022 i Decret 480/2024)',
  lang: 'ca',
  base,
  cleanUrls: false,
  srcExclude: [
    'README.md',
    'PROJECT_STATUS.md',
    'GEMINI.md',
    'docs/**',
    '_privada/**',
    'scripts/**',
    'Currículum Medi/**',
    'Projecte medi Geologia/**',
    'Projecte medi Geografia ESP - CAT/**',
    'Projecte Grecs - Romans/**'
  ],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@500;600;700;800&display=swap' }],
    ['meta', { name: 'theme-color', content: '#0f766e' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Portal Medi' }],
    ['meta', { name: 'application-name', content: 'Portal Medi' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Portal Medi · SdA Hub | Coneixement del Medi (Decret 175/2022)' }],
    ['meta', { property: 'og:description', content: 'Portal docent de Projectes i Situacions d\'Aprenentatge de Coneixement del Medi per a Cicle Superior (5è i 6è de Primària) amb dossiers DUA, sessions 5E, exportació CoRubrics 1-clic i clonadors de Google Drive.' }],
    ['meta', { property: 'og:url', content: 'https://elcordones.github.io/projectes-medi/' }],
    ['meta', { property: 'og:image', content: 'https://elcordones.github.io/projectes-medi/docs/screenshots/home-light.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],

  themeConfig: {
    siteTitle: '🌍 Portal Medi · SdA Hub',
    logo: {
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'
    },

    nav: [
      { text: 'Inici', link: '/' },
      {
        text: '📚 Projectes i SdA',
        items: [
          {
            text: '🟢 Cicle Superior Primària (5è i 6è)',
            items: [
              { text: '🌋 SdA 1 · Geologia: La Terra Viva (8 Sessions)', link: '/geologia/' },
              { text: '🗺️ SdA 2 · Geografia CAT i ESP (8 Sessions)', link: '/geografia/' },
              { text: '🏛️ SdA 3 · Grècia i Roma: Teatre (8 Sessions)', link: '/grecs-romans/' }
            ]
          },
          {
            text: '🗂️ Navegació Global',
            items: [
              { text: '🔎 Explorar Catàleg amb Filtres', link: '/#cataleg-sda' }
            ]
          }
        ]
      },
      {
        text: '🛠️ Web Apps i Recursos',
        items: [
          { text: '🧭 Centre de Recursos Complet (Amb Filtres)', link: '/recursos/' },
          { text: '💻 Web Apps Interactives i Bastides PDI', link: '/recursos/#web-apps' },
          { text: '⚖️ Banc de Rúbriques CoRubrics (Sheets / CSV)', link: '/recursos/#rubriques' },
          { text: '⚡ Scripts Google Drive i Programacions .docx', link: '/recursos/#scripts' }
        ]
      }
    ],

    sidebar: {
      '/geologia/': [
        {
          text: '🌋 SdA 1: La Terra Viva (Geologia)',
          collapsed: false,
          items: [
            { text: 'Visió General i Context', link: '/geologia/' },
            { text: 'Programació Curricular (175/2022)', link: '/geologia/programacio' },
            { text: 'Metodologia Puzle (4+1) i DUA', link: '/geologia/dua-metodologia' },
            { text: 'Els 5 Blocs i Dossiers DUA', link: '/geologia/dossiers' },
            { text: 'Plantilla 7 Slides i Recursos', link: '/geologia/materials' },
            { text: 'Avaluació 360°, CoRubrics i Passaport', link: '/geologia/avaluacio' },
            { text: '📁 Kit Relleu Docent i Google Drive', link: '/geologia/kit-substitucio' }
          ]
        },
        {
          text: '🗓️ Sessions pas a pas (Model 5E · S1–S8)',
          collapsed: false,
          items: [
            { text: 'S1 (Enganxa): Llançament i Equips', link: '/geologia/sessions/sessio-01' },
            { text: 'S2 (Explora): Investigació al Dossier DUA', link: '/geologia/sessions/sessio-02' },
            { text: 'S3 (Explica): Redacció Pròpia a Slides', link: '/geologia/sessions/sessio-03' },
            { text: 'S4 (Elabora 1): Disseny Visual i Preguntes Test', link: '/geologia/sessions/sessio-04' },
            { text: 'S5 (Elabora 2): Puzle Taules Mixtes i Mapa', link: '/geologia/sessions/sessio-05' },
            { text: 'S6 (Avalua 1): Assaig Oral i Checklist', link: '/geologia/sessions/sessio-06' },
            { text: 'S7 (Avalua 2): Congrés Oral i CoRubrics', link: '/geologia/sessions/sessio-07' },
            { text: 'S8 (Avalua 3): Gran Quizizz i Retorn 360°', link: '/geologia/sessions/sessio-08' }
          ]
        }
      ],
      '/geografia/': [
        {
          text: '🗺️ SdA 2: El Mosaic de Paisatges (Geografia)',
          collapsed: false,
          items: [
            { text: 'Visió General i Context', link: '/geografia/' },
            { text: 'Programació Curricular (175/2022)', link: '/geografia/programacio' },
            { text: 'Metodologia Puzle (4+1) i DUA', link: '/geografia/dua-metodologia' },
            { text: 'Dossiers DUA Catalunya (5è) i Espanya (6è)', link: '/geografia/dossiers' },
            { text: 'Plantilla 7 Slides i Mapes', link: '/geografia/materials' },
            { text: 'Avaluació 360°, CoRubrics i Passaport', link: '/geografia/avaluacio' },
            { text: '📁 Kit Relleu Docent i Google Drive', link: '/geografia/kit-substitucio' }
          ]
        },
        {
          text: '🗓️ Sessions pas a pas (Model 5E · S1–S8)',
          collapsed: false,
          items: [
            { text: 'S1 (Enganxa): Llançament del Viatge i Equips', link: '/geografia/sessions/sessio-01' },
            { text: 'S2 (Explora): Investigació al Dossier DUA', link: '/geografia/sessions/sessio-02' },
            { text: 'S3 (Explica): Redacció a Slides (Text Primer)', link: '/geografia/sessions/sessio-03' },
            { text: 'S4 (Elabora 1): Disseny Visual i Preguntes Test', link: '/geografia/sessions/sessio-04' },
            { text: 'S5 (Elabora 2): Mapa Conceptual del Territori', link: '/geografia/sessions/sessio-05' },
            { text: 'S6 (Avalua 1): Assaig Oral i Diana d\'Assaig', link: '/geografia/sessions/sessio-06' },
            { text: 'S7 (Avalua 2): Congrés Geogràfic i CoRubrics', link: '/geografia/sessions/sessio-07' },
            { text: 'S8 (Avalua 3): Gran Quizizz i Retorn 360°', link: '/geografia/sessions/sessio-08' }
          ]
        }
      ],
      '/grecs-romans/': [
        {
          text: '🏛️ SdA 3: Grècia i Roma (Clàssics a Escena)',
          collapsed: false,
          items: [
            { text: 'Visió General i Context', link: '/grecs-romans/' },
            { text: 'Programació Curricular (175/2022)', link: '/grecs-romans/programacio' },
            { text: 'Metodologia Puzle (4+1) i DUA', link: '/grecs-romans/dua-metodologia' },
            { text: 'Els 5 Blocs i Dossiers DUA', link: '/grecs-romans/dossiers' },
            { text: 'Guió Teatral, Model i Recursos', link: '/grecs-romans/materials' },
            { text: 'Avaluació 360°, CoRubrics i Passaport', link: '/grecs-romans/avaluacio' },
            { text: '📁 Kit Relleu Docent i Google Drive', link: '/grecs-romans/kit-substitucio' }
          ]
        },
        {
          text: '🗓️ Sessions pas a pas (Model 5E · S1–S8)',
          collapsed: false,
          items: [
            { text: 'S1 (Enganxa): Llançament PDI i Equips', link: '/grecs-romans/sessions/sessio-01' },
            { text: 'S2 (Explora): Investigació al Dossier DUA', link: '/grecs-romans/sessions/sessio-02' },
            { text: 'S3 (Explica): Personatges i Esquema 3 Actes', link: '/grecs-romans/sessions/sessio-03' },
            { text: 'S4 (Elabora 1): Guió Teatral i Preguntes Test', link: '/grecs-romans/sessions/sessio-04' },
            { text: 'S5 (Elabora 2): Lectura Dramatitzada i Atrezzo', link: '/grecs-romans/sessions/sessio-05' },
            { text: 'S6 (Avalua 1): Assaig Creuat i Checklist', link: '/grecs-romans/sessions/sessio-06' },
            { text: 'S7 (Avalua 2): Estrena Teatral i CoRubrics', link: '/grecs-romans/sessions/sessio-07' },
            { text: 'S8 (Avalua 3): Gran Quizizz i Retorn 360°', link: '/grecs-romans/sessions/sessio-08' }
          ]
        }
      ],
      '/recursos/': [
        {
          text: '🛠️ Centre de Web Apps i Recursos',
          collapsed: false,
          items: [
            { text: '🧭 Tots els Recursos (Amb Filtres)', link: '/recursos/' },
            { text: '💻 Web Apps Interactives PDI', link: '/recursos/#web-apps' },
            { text: '⚖️ Banc de Rúbriques CoRubrics', link: '/recursos/#rubriques' },
            { text: '⚡ Scripts Google Drive i Relleu', link: '/recursos/#scripts' },
            { text: '📄 Programacions .docx i Dossiers', link: '/recursos/#documents' }
          ]
        },
        {
          text: '📚 Anar a les Situacions d\'Aprenentatge',
          collapsed: false,
          items: [
            { text: '🌋 SdA 1 · Geologia: La Terra Viva', link: '/geologia/' },
            { text: '🗺️ SdA 2 · Geografia CAT i ESP', link: '/geografia/' },
            { text: '🏛️ SdA 3 · Grècia i Roma: Teatre', link: '/grecs-romans/' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Cercar als Projectes de Medi',
                buttonAriaLabel: 'Cercar als Projectes de Medi'
              },
              modal: {
                noResultsText: 'No s\'han trobat resultats per a',
                resetButtonTitle: 'Netejar cerca',
                footer: {
                  selectText: 'per seleccionar',
                  navigateText: 'per navegar',
                  closeText: 'per tancar'
                }
              }
            }
          }
        }
      }
    },

    docFooter: {
      prev: 'Sessió / Pàgina anterior',
      next: 'Següent sessió / pàgina'
    },

    outline: {
      level: [2, 3],
      label: 'En aquesta pàgina'
    },

    returnToTopLabel: 'Tornar a dalt',
    sidebarMenuLabel: 'Menú del Projecte',
    darkModeSwitchLabel: 'Tema visual'
  }
});
