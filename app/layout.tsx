import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adventure Travel Discovery',
  description: 'Find your perfect adventure trip with our AI concierge',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
