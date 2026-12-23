import './globals.css';
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport = {
  themeColor: '#174C3C',
};

export const metadata = {
  metadataBase: new URL('https://gilbert-portfolio.vercel.app'),
  title: 'Gilbert Irumva | Software Developer and Front End Engineer',
  description:
    'Portfolio of Gilbert Irumva, a Software Developer specializing in Next.js, React, TypeScript, and modern web architectures. Building resilient digital solutions, CMS integrations, and high impact web platforms.',
  keywords: [
    'Gilbert Irumva',
    'Software Developer',
    'Front End Developer',
    'Full Stack Developer',
    'Next.js Developer',
    'React Developer',
    'TypeScript Engineer',
    'Sanity CMS',
    'Web Developer Nairobi',
    'Software Engineer Kenya',
  ],
  authors: [{ name: 'Gilbert Irumva' }],
  openGraph: {
    title: 'Gilbert Irumva | Software Developer',
    description:
      'Building resilient web applications, accessible digital experiences, and scalable software systems with clean architecture.',
    url: 'https://gilbert-portfolio.vercel.app',
    siteName: 'Gilbert Irumva Portfolio',
    images: [
      {
        url: '/Gilbert.jpg',
        width: 1200,
        height: 630,
        alt: 'Gilbert Irumva, Software Developer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/brand-mark.svg',
    shortcut: '/brand-mark.svg',
    apple: '/brand-mark.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} font-sans scroll-smooth`}>
      <head>
        <link rel="icon" href="/brand-mark.svg" type="image/svg+xml" />
      </head>
      <body className="bg-[#F7F6F0] text-[#242B27] antialiased selection:bg-[#174C3C]/15 selection:text-[#174C3C] font-sans">
        {children}
      </body>
    </html>
  );
}
