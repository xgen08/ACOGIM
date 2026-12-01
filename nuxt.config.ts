// Build statique GitHub Pages seulement sur demande explicite (DEPLOY_TARGET=github-pages).
// Avant, on testait GITHUB_ACTIONS : le build de la CI ne ressemblait donc pas à celui de Hostinger.
const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages'
const basePath = isGitHubPages ? '/ACOGIM' : ''

// URL de l'espace d'administration. Elle n'est pas écrite dans le dépôt (il est public) :
// elle vient de la variable ADMIN_PATH, à définir sur Hostinger (ex. /gestion-k7x2q9).
// Les fichiers restent dans pages/admin/ : seule l'URL publique change.
// /admin ne répond plus (404). En local, sans ADMIN_PATH, on garde /admin.
const adminPathBrut = (process.env.ADMIN_PATH || '').trim().replace(/\/+$/, '')
if (adminPathBrut && !/^\/[A-Za-z0-9][A-Za-z0-9_-]{5,63}$/.test(adminPathBrut)) {
  throw new Error(`ADMIN_PATH invalide (« ${adminPathBrut} ») : un seul segment, 6 caractères minimum, lettres/chiffres/-/_ (ex. /gestion-k7x2q9).`)
}
if (['/admin', '/api', '/_nuxt', '/uploads'].some((p) => adminPathBrut.toLowerCase().startsWith(p))) {
  throw new Error(`ADMIN_PATH ne peut pas commencer par /admin, /api, /_nuxt ni /uploads.`)
}
const adminPath = adminPathBrut || '/admin'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  modules: [
    '@nuxtjs/tailwindcss',
    'nuxt-auth-utils',
    // Refuse un build de production sans ADMIN_PATH, pour ne jamais remettre /admin en ligne par oubli.
    (_options, nuxt) => {
      nuxt.hook('build:before', () => {
        if (!nuxt.options.dev && !adminPathBrut) {
          throw new Error('ADMIN_PATH manquant : définissez-le (ex. /gestion-k7x2q9) dans les variables d\'environnement Hostinger.')
        }
      })
    }
  ],
  css: ['~/assets/css/main.css'],
  hooks: {
    // Déplace toutes les pages de pages/admin/ sous l'URL secrète.
    'pages:extend'(pages) {
      for (const page of pages) {
        if (page.path === '/admin' || page.path.startsWith('/admin/')) {
          page.path = adminPath + page.path.slice('/admin'.length)
        }
      }
    }
  },
  runtimeConfig: {
    // Code demandé pour créer le premier compte admin (variable NUXT_ADMIN_SETUP_TOKEN).
    // Obligatoire en production : sans lui, la création du premier compte est refusée.
    adminSetupToken: ''
  },
  vite: {
    // Utilisé par utils/adminUrl.js pour construire les liens de l'admin.
    define: {
      __ADMIN_PATH__: JSON.stringify(adminPath)
    },
    server: {
      allowedHosts: ['.ngrok-free.dev', '.ngrok-free.app', '.ngrok.io']
    }
  },
  app: {
    baseURL: isGitHubPages ? '/ACOGIM/' : '/',
    head: {
      title: 'ACOGIM-CI — Construction, Immobilier & Maintenance Industrielle',
      htmlAttrs: { lang: 'fr' },
      script: [
        {
          // Active le masquage des éléments v-reveal avant le premier affichage.
          // Filet de sécurité : si le plugin ne démarre pas sous 4 s, tout redevient visible.
          innerHTML:
            "if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealStarted)d.classList.remove('reveal-ready')},4000)}",
          tagPosition: 'head'
        }
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            "ACOGIM-CI : Agence de Construction, de Gestion Immobilières et de Maintenance Côte d'Ivoire. Achat/vente de biens, construction, gestion immobilière et maintenance industrielle (GMAO, sécurité électronique)."
        }
      ],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${basePath}/favicon-32x32.png` },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: `${basePath}/favicon-16x16.png` },
        { rel: 'icon', type: 'image/x-icon', href: `${basePath}/favicon.ico` },
        { rel: 'apple-touch-icon', sizes: '180x180', href: `${basePath}/apple-touch-icon.png` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href:
            'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap'
        }
      ]
    }
  }
})
