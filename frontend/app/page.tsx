'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useAuth } from '@/lib/auth';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white relative">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-purple-900/10 to-transparent"></div>

      <Header />

      <main className="container mx-auto px-4 py-16 max-w-4xl relative z-10">
        <div className="text-center slide-in-up">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-purple-300">
              Professional Task Management
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Nexus</span> <span className="gradient-text">Tasks</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Streamline your workflow with powerful task management designed for modern teams and professionals.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button variant="primary" size="lg">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <Link href="/signup">
                <Button variant="primary" size="lg">
                  Get Started
                </Button>
              </Link>
            )}
            <Link href="/#features">
              <Button variant="secondary" size="lg">
                Learn More
              </Button>
            </Link>
          </div>

          <div className="max-w-6xl mx-auto mb-20">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Everything you need to stay organized</h2>
              <p className="text-gray-400 text-lg">
                Powerful features designed for teams and individuals who value efficiency.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.07] transition-all group">
                <div className="w-12 h-12 rounded-lg bg-purple-600/20 flex items-center justify-center mb-5 group-hover:bg-purple-600/30 transition-colors">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Quick Task Creation</h3>
                <p className="text-sm text-gray-400 leading-relaxed">Create tasks instantly with our streamlined interface and bulk import tools.</p>
              </div>

              <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.07] transition-all group">
                <div className="w-12 h-12 rounded-lg bg-purple-600/20 flex items-center justify-center mb-5 group-hover:bg-purple-600/30 transition-colors">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Smart Organization</h3>
                <p className="text-sm text-gray-400 leading-relaxed">Filter, sort, and prioritize your tasks to focus on what matters most.</p>
              </div>

              <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.07] transition-all group">
                <div className="w-12 h-12 rounded-lg bg-purple-600/20 flex items-center justify-center mb-5 group-hover:bg-purple-600/30 transition-colors">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Track Progress</h3>
                <p className="text-sm text-gray-400 leading-relaxed">Monitor your achievements and stay motivated with clear progress tracking.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}