import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Codeware Coding Club',
    short_name: 'Codeware',
    description: 'Code. Collaborate. Innovate.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    icons: [
      {
        src: '/images/codeware-logo.png',
        type: 'image/png',
      },
    ],
  };
}
