import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import AIText from './components/AIText';
import Sidebar from './components/Sidebar';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hava Proqnozu | Weather App',
  description: 'Real zamanlı hava proqnozu və AI məsləhətləri',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className={`${inter.className} bg-slate-900 text-gray-300`}>
        <div className="flex flex-col md:flex-row min-h-screen p-4 gap-6">
          <Sidebar />
          <div className="flex-grow">{children}</div>
          <AIText />
        </div>
      </body>
    </html>
  );
}