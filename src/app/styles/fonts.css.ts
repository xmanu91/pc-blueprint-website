import { JetBrains_Mono } from 'next/font/google';
import localFont from 'next/font/local'

export const clashDisplay = localFont({
  // Use public path so Next serves it reliably
  src: '../../../public/fonts/ClashDisplay-Variable.woff2',
  display: 'swap',
  variable: '--font-clash-display',
  weight: '100 900',
})

export const jetBrainsMono = JetBrains_Mono({
  variable: "--jetbrains-mono",
  subsets: ["latin"],
});
