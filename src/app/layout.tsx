
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { MoodProvider } from "@/context/MoodContext";

export const metadata: Metadata = {
  title: 'MoodSync | Reflect & Thrive',
  description: 'Track your daily mood, visualize patterns, and gain emotional insights with MoodSync.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <MoodProvider>
          {children}
          <Toaster />
        </MoodProvider>
      </body>
    </html>
  );
}
