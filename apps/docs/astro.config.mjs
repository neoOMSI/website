import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import starlightVersions from 'starlight-versions';

export default defineConfig({
  site: 'https://docs.neoomsi.com',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'neoOMSI Docs',
      favicon: '/favicon.ico',
      logo: {
        src: '@neoomsi/brand/assets/logos/icon-gradient.svg',
        alt: 'neoOMSI',
      },
      credits: false,
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/neoOMSI/neoOMSI' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/neoomsi' },
      ],
      customCss: ['./src/styles/custom.css'],
      components: {
        PageTitle: './src/components/PageTitle.astro',
        Banner: './src/components/Banner.astro',
        Footer: './src/components/Footer.astro',
      },
      plugins: [
        starlightVersions({
          current: { label: '0.4.0 Stable', redirect: 'same-page' },
          versions: [
            { slug: 'v0-5', label: '0.5.0 Nightly', redirect: 'same-page' },
            { slug: 'v0-3', label: '0.3.0 (archive)', redirect: 'root' },
          ],
        }),
      ],
      sidebar: [
        { slug: 'index', label: 'Overview' },
        {
          label: 'Players',
          items: [
            'player/system-requirements',
            'installer',
            'player/user-guide',
            'player/controls',
            'player/options',
            'player/custom-destination-displays',
            'player/passengers',
            'player/multiplayer',
            'player/command-line',
            'player/troubleshooting',
            'player/linux-controller-axes',
          ],
        },
        {
          label: 'Server owners',
          items: ['server'],
        },
        {
          label: 'Content creators',
          items: [
            'creators/destination-display-presets',
            'creators/map-creators',
            'creators/html-textures',
            'creators/trams',
            'creators/spotlight-cookies',
            'creators/trolleybuses',
            'creators/shared-assets',
            'creators/ticket-functions',
            'creators/lua-plugins',
          ],
        },
        {
          label: 'Compatibility',
          items: ['compatibility'],
        },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
