import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AeroPlus · Delhi air quality prototype',
  description: 'Explore Delhi air quality with an illustrative AQI dataset and predefined questions.',
};

export const viewport: Viewport = {
  themeColor: '#f5f7f4',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
