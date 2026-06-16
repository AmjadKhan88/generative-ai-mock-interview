/**
 * app/layout.tsx — Root layout
 * Wraps the entire application with providers, fonts, and global metadata.
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Toaster } from 'react-hot-toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'InterviewAI — AI-Powered Mock Interview Platform',
  description:
    'Practice technical, behavioral, and general interviews with an adaptive AI interviewer. Get real-time feedback, scores, and actionable suggestions to land your dream job.',
  keywords: ['mock interview', 'AI interview', 'technical interview', 'interview practice', 'Gemini AI'],
  authors: [{ name: 'InterviewAI' }],
  openGraph: {
    title: 'InterviewAI — AI-Powered Mock Interview Platform',
    description: 'Practice interviews with an adaptive AI and get instant feedback.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-screen flex flex-col antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  borderRadius: '12px',
                  background: 'var(--toast-bg, #1e293b)',
                  color: '#f1f5f9',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: '14px',
                },
                success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
                error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
