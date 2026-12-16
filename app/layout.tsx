import type { Metadata } from 'next';
import { Header, ThemeProvider } from '@/components/shared';
import { Toaster } from 'react-hot-toast';

import { Nunito } from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  subsets: ['cyrillic'],
  variable: '--font-nunito',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Татйл',
  description: 'Описание',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${nunito.className} min-h-screen antialiased bg-c-body`}>
        <main>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange>
            <Header />
            {children}
            <Toaster />
          </ThemeProvider>
        </main>
      </body>
    </html>
  );
}
