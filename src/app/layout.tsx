import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Futcatively — Developer-First Freelance Platform for Arab Developers',
  description: 'Futcatively connects vetted Arab software developers with global clients. Code-verified talent, fair 8% commission, instant payments. The #1 developer freelance platform for MENA.',
  keywords: ['freelance developers', 'Arab developers', 'MENA freelance', 'hire developers', 'software engineers', 'منصة فريلانسر'],
  openGraph: {
    title: 'Futcatively — Developer-First Freelance Platform',
    description: 'Code-verified Arab developers. 8% commission. Instant payments.',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" style={{ background: '#080E14' }}>
      {/* Blocking script: reads localStorage BEFORE first paint to avoid white flash */}
      <script dangerouslySetInnerHTML={{ __html: `
        (function(){
          try {
            var t = localStorage.getItem('futcatively-theme');
            document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
          } catch(e) {
            document.documentElement.setAttribute('data-theme', 'dark');
          }
        })()
      ` }} />
      <body style={{ background: '#080E14' }}>
        <AuthProvider>
          <ThemeProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#1a1d2e',
                  color: '#e2e8f0',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '14px',
                },
                success: { iconTheme: { primary: '#00D4FF', secondary: '#0a0d1a' } },
                error: { iconTheme: { primary: '#f87171', secondary: '#0a0d1a' } },
              }}
            />
          </ThemeProvider>
        </AuthProvider>
        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Ffreelancep6371back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.17" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" />
      </body>
    </html>
  );
}