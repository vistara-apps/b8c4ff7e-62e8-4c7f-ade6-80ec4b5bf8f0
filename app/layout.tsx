import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ToastContainer } from '@/components/ui/Toast';
import { Toaster } from 'react-hot-toast';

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
          <ToastContainer />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(17, 24, 39, 0.8)',
                color: '#fff',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
