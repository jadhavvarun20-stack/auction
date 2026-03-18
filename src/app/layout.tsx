import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AutoBid – Secure Vehicle Auctions',
  description:
    'AutoBid – Buy and sell vehicles through secure, transparent auctions. Browse verified listings from banks and dealers.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#f8f6f1] text-gray-900 antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
