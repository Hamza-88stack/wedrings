import { Providers } from '@/components/providers';
import "./globals.css";

export const metadata = {
  title: "WedRings - Find Your Perfect Match",
  description: "Premium matrimonial platform to find your life partner",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
