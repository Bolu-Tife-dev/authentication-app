// app/layout.js
// Root layout - wraps every page with global styles, fonts, and providers

import '../styles/globals.css';
import { ThemeProvider } from '../components/ThemeProvider';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'AuthApp — Secure Authentication',
  description: 'A full-stack authentication demo built with Next.js, MongoDB, and JWT',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <ThemeProvider>
          {/* Ambient background blobs */}
          <div className="gradient-blob w-96 h-96 bg-blue-500 top-0 left-0" />
          <div className="gradient-blob w-80 h-80 bg-blue-700 bottom-20 right-10" style={{ animationDelay: '4s' }} />

          <Navbar />
          <main className="relative z-10 min-h-screen">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
