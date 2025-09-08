import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Faith Fighters Arena',
  description: 'Own, Train, and Battle Your NFT Fighters on Base',
  keywords: ['NFT', 'Gaming', 'Base', 'Blockchain', 'Battle Arena'],
  openGraph: {
    title: 'Faith Fighters Arena',
    description: 'Own, Train, and Battle Your NFT Fighters on Base',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
