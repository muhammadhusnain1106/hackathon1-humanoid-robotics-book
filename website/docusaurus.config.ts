// // import {themes as prismThemes} from 'prism-react-renderer';
// // import type {Config} from '@docusaurus/types';
// // import type * as Preset from '@docusaurus/preset-classic';

// // This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// // const config: Config = {
// //   title: 'Physical AI & Humanoid Robotics',
// //   tagline: 'A Comprehensive Textbook',
// //   favicon: 'img/favicon.ico',

//   // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
//   // future: {
//   //   v4: true, // Improve compatibility with the upcoming Docusaurus v4
//   // },

//   // Set the production url of your site here
//   // url: 'https://your-docusaurus-site.example.com',
//   // Set the /<baseUrl>/ pathname under which your site is served
//   // For GitHub pages deployment, it is often '/<projectName>/'
//   // baseUrl: '/',

//   // GitHub pages deployment config.
//   // If you aren't using GitHub pages, you don't need these.
//   // organizationName: 'facebook', // Usually your GitHub org/user name.
//   // projectName: 'docusaurus', // Usually your repo name.

//   // onBrokenLinks: 'throw',

//   // Even if you don't use internationalization, you can use this field to set
//   // useful metadata like html lang. For example, if your site is Chinese, you
//   // may want to replace "en" with "zh-Hans".
//   // i18n: {
//   //   defaultLocale: 'en',
//   //   locales: ['en'],
//   // },

//   // presets: [
//   //   [
//   //     'classic',
//   //     {
//   //       docs: {
//   //         sidebarPath: './sidebars.ts',
//           // Please change this to your repo.
//           // Remove this to remove the "edit this page" links.
//         //   editUrl:
//         //     'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
//         // },
//         // blog: {
//         //   showReadingTime: true,
//         //   feedOptions: {
//         //     type: ['rss', 'atom'],
//         //     xslt: true,
//         //   },
//           // Please change this to your repo.
//           // // Remove this to remove the "edit this page" links.
//           // editUrl:
//           //   'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
//           // Useful options to enforce blogging best practices
//   //         onInlineTags: 'warn',
//   //         onInlineAuthors: 'warn',
//   //         onUntruncatedBlogPosts: 'warn',
//   //       },
//   //       theme: {
//   //         customCss: './src/css/custom.css',
//   //       },
//   //     } satisfies Preset.Options,
//   //   ],
//   // ],

//   // themeConfig: {
//     // Replace with your project's social card
// //     image: 'img/docusaurus-social-card.jpg',
// //     colorMode: {
// //       respectPrefersColorScheme: true,
// //     },
// //     navbar: {
// //       title: 'Physical AI & Humanoid Robotics',
// //       logo: {
// //         alt: 'My Site Logo',
// //         src: 'img/logo.svg',
// //       },
// //       items: [

// //         {
// //           type: 'docSidebar',
// //           sidebarId: 'modulesSidebar',
// //           position: 'left',
// //           label: 'Modules',
// //         },
// //         {
// //           href: 'https://github.com/facebook/docusaurus',
// //           label: 'GitHub',
// //           position: 'right',
// //         },
// //       ],
// //     },
// //     footer: {
// //       style: 'dark',
// //       links: [
// //         {
// //           title: 'Docs',
// //           items: [
// //             {
// //               label: 'Modules',
// //               to: '/docs/01-robotic-nervous-system-ros2',
// //             },
// //           ],
// //         },
// //         {
// //           title: 'Community',
// //           items: [
// //             {
// //               label: 'Stack Overflow',
// //               href: 'https://stackoverflow.com/questions/tagged/docusaurus',
// //             },
// //             {
// //               label: 'Discord',
// //               href: 'https://discordapp.com/invite/docusaurus',
// //             },
// //             {
// //               label: 'X',
// //               href: 'https://x.com/docusaurus',
// //             },
// //           ],
// //         },
// //         {
// //           title: 'More',
// //           items: [
// //             {
// //               label: 'GitHub',
// //               href: 'https://github.com/facebook/docusaurus',
// //             },
// //           ],
// //         },
// //       ],
// //       copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
// //     },
// //     prism: {
// //       theme: prismThemes.github,
// //       darkTheme: prismThemes.dracula,
// //     },
// //   } satisfies Preset.ThemeConfig,
// // };

// // export default config;




// import { themes as prismThemes } from 'prism-react-renderer';
// import type { Config } from '@docusaurus/types';
// import type * as Preset from '@docusaurus/preset-classic';

// const config: Config = {
//   title: 'Physical AI & Humanoid Robotics',
//   tagline: 'AI-Native Textbook for Humanoid & Physical Intelligence',
//   favicon: 'img/favicon.ico',

//   future: {
//     v4: true,
//   },

//   url: 'http://localhost',
//   baseUrl: '/',

//   onBrokenLinks: 'throw',

//   i18n: {
//     defaultLocale: 'en',
//     locales: ['en'],
//   },

//   presets: [
//     [
//       'classic',
//       {
//         docs: {
//           sidebarPath: require.resolve('./sidebars.ts'),
//           routeBasePath: '/', // 📘 Docs = Homepage
//           editUrl: undefined, // ❌ remove edit links
//         },

//         blog: false, // ❌ BLOG COMPLETELY DISABLED

//         theme: {
//           customCss: require.resolve('./src/css/custom.css'),
//         },
//       } satisfies Preset.Options,
//     ],
//   ],

//   themeConfig: {
//     image: 'img/social-card.png',

//     colorMode: {
//       defaultMode: 'light',
//       disableSwitch: false,
//       respectPrefersColorScheme: true,
//     },

//     navbar: {
//       title: 'Humanoid Robotics Book',
//       logo: {
//         alt: 'Humanoid Robotics Logo',
//         src: 'img/logo.svg',
//       },
//       items: [
//         {
//           type: 'docSidebar',
//           sidebarId: 'modulesSidebar',
//           position: 'left',
//           label: 'Modules',
//         },
//       ],
//     },

//     footer: {
//       style: 'dark',
//       links: [
//         {
//           title: 'Textbook',
//           items: [
//             {
//               label: 'All Modules',
//               to: '/',
//             },
//           ],
//         },
//       ],
//       copyright: `© ${new Date().getFullYear()} Physical AI & Humanoid Robotics`,
//     },

//     prism: {
//       theme: prismThemes.github,
//       darkTheme: prismThemes.dracula,
//     },
//   } satisfies Preset.ThemeConfig,
// };

// export default config;





import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'AI-Native Textbook for Humanoid & Physical Intelligence',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'http://localhost',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.ts'),
          routeBasePath: '/', // 📘 Docs = Homepage
          editUrl: undefined, // ❌ remove edit links
        },
        blog: false, // ❌ BLOG COMPLETELY DISABLED
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Humanoid Robotics Book',
      logo: {
        alt: 'Humanoid Robotics Logo',
        src: 'img/robot.jpg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'modulesSidebar',
          position: 'left',
          label: 'Modules',
        },
      ],
    },

    // ✅ Footer added here
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Textbook',
          items: [
            {
              label: 'All Modules',
              to: '/',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/facebook/docusaurus',
            },
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            },
          ],
        },
        {
          title: 'Contact',
          items: [
            {
              label: 'Email: muhammadhusnanin1106@gmail.com',
              href: 'mailto: muhammadhusnanin1106@gmail.com',
            },
            {
              label: 'Phone: +92 3199241339',
              href: 'tel:+923199241339',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Physical AI & Humanoid Robotics | Built with Docusaurus | Muhammad Hunain ♥`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
