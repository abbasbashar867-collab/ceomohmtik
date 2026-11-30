import './globals.css';
import type { Metadata, Viewport } from 'next';
import { PlatformProvider } from '@/context/PlatformContext';
import Navbar from '@/components/Navbar';
import AccountStatusBanner from '@/components/AccountStatusBanner';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'MOHIMTAK | مهمتك — منصة الأعمال والمهام والحملات والمحافظ المالية',
  description: 'المنصة العراقية الأولى المتكاملة لربط الشركات بالمنفذين والمسوقين عبر مهام وحملات رقمية ومحافظ مالية آمنة.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-brand-500 selection:text-white">
        <PlatformProvider>
          <Navbar />
          <AccountStatusBanner />
          <div className="flex-1 flex flex-col">{children}</div>
        </PlatformProvider>
      </body>
    </html>
  );
}
