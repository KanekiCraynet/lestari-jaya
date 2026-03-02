import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Admin — PT Lestari Jaya Bangsa',
    template: '%s | Admin LJB',
  },
  description: 'Admin panel untuk mengelola konten website PT Lestari Jaya Bangsa',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 font-sans antialiased">{children}</body>
    </html>
  );
}
