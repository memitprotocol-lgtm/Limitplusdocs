import { defineConfig } from 'vitepress'
import { links } from '../src/lib/links.js'

export default defineConfig({
  title: 'BOND Documentation',
  description: 'Decentralized Limit Orders on Monad',
  base: '/',
  lang: 'en-US',
  outDir: 'dist',
  ignoreDeadLinks: false,
  
  head: [
    ['link', { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#8fcef8' }],
    ['meta', { property: 'og:title', content: 'BOND - Limit Orders Documentation' }],
    ['meta', { property: 'og:description', content: 'Learn how to use BOND limit orders on Monad blockchain' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ],

  themeConfig: {
    logo: '/logo.svg',
    
    nav: [
      { text: 'Guide', link: '/guide/what-is-bond' },
      { text: 'API', link: '/api/overview' },
      { text: 'Examples', link: '/examples/basic-order' },
      { 
        text: 'Links',
        items: [
          { text: 'Landing Page', link: links.landing },
          { text: 'Launch App', link: links.app },
          { text: 'GitHub', link: links.github },
          { text: 'Discord', link: links.discord }
        ]
      }
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'What is BOND?', link: '/guide/what-is-bond' },
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'How It Works', link: '/guide/how-it-works' }
          ]
        },
        {
          text: 'Using BOND',
          items: [
            { text: 'Creating Orders', link: '/guide/creating-orders' },
            { text: 'Understanding Fees', link: '/guide/fees' }
          ]
        }
      ],
      '/api/': [
        {
          text: 'API Reference',
          items: [
            { text: 'Overview', link: '/api/overview' }
          ]
        }
      ],
      '/examples/': [
        {
          text: 'Examples',
          items: [
            { text: 'Basic Order', link: '/examples/basic-order' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: links.github },
      { icon: 'discord', link: links.discord },
      { icon: 'twitter', link: links.twitter }
    ],

    footer: {
      message: 'Built for Monad blockchain',
      copyright: 'Copyright © 2024 BOND Team'
    },

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: `${links.github}/edit/main/docs/:path`,
      text: 'Edit this page on GitHub'
    }
  },

  // i18n configuration for future Thai support
  locales: {
    root: {
      label: 'English',
      lang: 'en-US'
    }
    // th: {
    //   label: 'ไทย',
    //   lang: 'th-TH',
    //   themeConfig: {
    //     nav: [
    //       { text: 'คู่มือ', link: '/th/guide/what-is-bond' }
    //     ]
    //   }
    // }
  }
})
