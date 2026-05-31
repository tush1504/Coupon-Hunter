import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

import { Providers } from '@/components/layout/Providers';
import { Navbar } from '@/components/layout/Navbar';

export const metadata = {
  title: 'Swiggy Coupon Hunt - Cheapest meals near you',
  description: 'Find the cheapest Swiggy deal near you with real personalised coupons.',
  openGraph: {
    title: 'Swiggy Coupon Hunt',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}