import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mindsync Doctor Console',
  description: 'Demo mental wellness monitoring and risk recognition console',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
