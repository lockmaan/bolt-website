import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'John Developer - Full Stack Developer Portfolio',
  description: 'Professional portfolio showcasing full-stack development skills, projects, and expertise in React, Node.js, and modern web technologies.',
  keywords: 'full-stack developer, react, nodejs, portfolio, web development',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}