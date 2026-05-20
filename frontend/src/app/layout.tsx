import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LanceFx - Global Freelancer Payments',
  description: 'Receive global payments instantly in stablecoins.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
