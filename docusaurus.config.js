// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Spaceflight Dynamics Framework',
  tagline: 'Open-source spacecraft dynamics, numerical simulation and scientific research',
  // Primary PNG favicon with conventional ICO and Apple touch alternatives.
  favicon: 'favicon.png',

  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' },
    },
    {
      tagName: 'link',
      attributes: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
    },
  ],

  future: {
    v4: true,
  },

  // Production domain
  url: 'https://www.aerospace-simulation.dev',

  // Custom domain deployment
  baseUrl: '/',

  // GitHub Pages
  organizationName: 'gerd-lrt-dev',
  projectName: 'aerospace-simulation',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
        },

        blog: false,

        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  stylesheets: [
    '/css/hero.css',

    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css',
      type: 'text/css',
      integrity:
        'sha384-vZTG9CkD7F8F4s1Ttq2dXZkZ3YB+6+Jk6bXIpwM1KgiEkfK1pSvi8aF6F0B',
      crossorigin: 'anonymous',
    },
  ],

  themeConfig: {
    image: 'img/social-card.jpg',

    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },

    navbar: {
      title: 'SDF',

      items: [
        {
          to: '/about',
          label: 'About',
          position: 'left',
        },

        {
          to: '/simulation',
          label: 'Simulation',
          position: 'left',
        },

        {
          to: '/simulation/architecture',
          label: 'Architecture',
          position: 'left',
        },

        {
          to: '/simulation/data-flow',
          label: 'Runtime Data Flow',
          position: 'left',
        },

        {
          to: '/docs',
          label: 'Mathematics',
          position: 'left',
        },

        {
          to: '/verification',
          label: 'Verification',
          position: 'left',
        },

        {
          type: 'dropdown',
          label: 'Research',
          position: 'left',
          items: [
            { to: '/research', label: 'Research Overview' },
            { to: '/research/questions', label: 'Research Questions' },
            { to: '/research/reports', label: 'Scientific Reports' },
            { to: '/research/discussions', label: 'Scientific Discussions' },
          ],
        },

        {
          to: '/team',
          label: 'Team',
          position: 'left',
        },

        {
          to: '/recruiting',
          label: 'Collaborate',
          position: 'left',
        },

        {
          to: '/ai-assisted-engineering',
          label: 'AI-Assisted Engineering & Research',
          position: 'left',
        },

        {
          href: 'https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',

      copyright: `Copyright © ${new Date().getFullYear()} Aerospace Simulation`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
