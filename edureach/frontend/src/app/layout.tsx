import './globals.css';
import type { Metadata } from 'next';
import { useEffect } from 'react';

export const metadata: Metadata = {
  title: 'EduReach',
  description: 'Affordable online learning platform',
  manifest: '/manifest.webmanifest',
  themeColor: '#0d9488'
};

function SWRegister() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return null;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SWRegister />
        <div className="container">{children}</div>
      </body>
    </html>
  );
}