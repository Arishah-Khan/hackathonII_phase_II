'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth, signOut } from '@/lib/auth';

export const Header: React.FC = () => {
  const router = useRouter();
  const authData = useAuth();
  const isAuth = authData.isAuthenticated;

  const handleSignOut = async () => {
    await signOut();
    // Redirect manually after sign out
    router.push('/');
  };

  return (
    <header className="bg-gray-900/95 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center transition-transform group-hover:scale-105">
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <span className="text-2xl font-semibold text-white">Nexus <span className="text-purple-400">Tasks</span></span>
        </Link>

        

        <div className="flex items-center space-x-4">
          {isAuth ? (
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-white font-semibold text-sm">
                  {authData.user?.name?.charAt(0).toUpperCase() || authData.user?.email?.charAt(0).toUpperCase()}
                </div>
                <span className="text-white font-medium">
                  {authData.user?.name || authData.user?.email?.split('@')[0]}
                </span>
              </div>
              <Button
                variant="ghost"
                className="text-gray-300 hover:text-white"
                onClick={handleSignOut}
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Button variant="secondary" size="sm">
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="primary" size="sm">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};