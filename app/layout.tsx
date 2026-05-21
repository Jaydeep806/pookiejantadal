import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pookie Janta Dal — पूकी जनता दल',
  description: 'Building a New India. A political organisation for India\'s aspirational youth.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
