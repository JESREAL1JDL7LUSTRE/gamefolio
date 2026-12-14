import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-900.css';
import '@fontsource-variable/space-grotesk';
import { Chakra_Petch, Cinzel, Cormorant_Garamond, IM_Fell_English_SC, Oxanium } from 'next/font/google';
import localFont from 'next/font/local';
import { siteUrl } from '../site-url.js';
import './styles.css';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600', '800'],
  variable: '--font-ragnarok',
  display: 'swap',
});

const chakraPetch = Chakra_Petch({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-cyberpunk',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-elden',
  display: 'swap',
});

const imFellEnglishSC = IM_Fell_English_SC({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-phantom',
  display: 'swap',
});

const oxanium = Oxanium({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-horizon',
  display: 'swap',
});

// Fan-made Devil May Cry 5 logo typeface by Indra135.
const dmc5Font = localFont({
  src: '../games/devil-may-cry-5/DMC5Font.otf',
  variable: '--font-dmc',
  display: 'swap',
});

export const metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: 'Gamefolio', template: '%s | Gamefolio' },
  description: 'A personal game diary.',
};

export const viewport = { themeColor: '#121617' };

export default function RootLayout({ children }) {
  // Grammarly can add attributes to the body before React hydrates it.
  return <html lang="en" data-scroll-behavior="smooth" className={`${cinzel.variable} ${chakraPetch.variable} ${cormorantGaramond.variable} ${imFellEnglishSC.variable} ${dmc5Font.variable} ${oxanium.variable}`}><body suppressHydrationWarning>{children}</body></html>;
}
