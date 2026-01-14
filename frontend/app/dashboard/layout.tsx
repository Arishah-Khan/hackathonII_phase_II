import React from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white relative">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-purple-900/10 to-transparent"></div>

      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-4 py-8 max-w-6xl slide-in-up">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
}