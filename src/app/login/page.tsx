'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Get role from URL parameter
  const roleParam = searchParams.get('role') as 'developer' | 'client' | null;
  const [selectedRole, setSelectedRole] = useState<'developer' | 'client'>(roleParam || 'developer');

  useEffect(() => {
    if (roleParam) {
      setSelectedRole(roleParam);
    }
  }, [roleParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Please fill in all fields'); return; }
    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);
    if (result.success) {
      toast.success('Welcome back! 🚀');
      router.push(`/dashboard/${selectedRole}`);
    } else {
      toast.error(result.error || 'Login failed');
    }
  };

  const quickLogin = async (type: 'developer' | 'client') => {
    const creds = type === 'developer'
      ? { email: 'ahmed@futcatively.com', password: 'demo123' }
      : { email: 'client@futcatively.com', password: 'demo123' };
    setEmail(creds.email);
    setPassword(creds.password);
    setIsLoading(true);
    const result = await login(creds.email, creds.password);
    setIsLoading(false);
    if (result.success) {
      toast.success(`Logged in as ${type} demo account!`);
      router.push(type === 'developer' ? '/dashboard/developer' : '/dashboard/client');
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    
    // Simulate Google OAuth flow
    setTimeout(async () => {
      const googleUser = {
        email: 'user@gmail.com',
        password: 'google-oauth-token',
      };
      
      const result = await login(googleUser.email, googleUser.password);
      setIsLoading(false);
      
      if (result.success) {
        toast.success('Logged in with Google! 🚀');
        router.push(`/dashboard/${selectedRole}`);
      } else {
        // If user doesn't exist, redirect to register
        toast.error('Account not found. Please sign up first.');
        router.push(`/register?role=${selectedRole}`);
      }
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-primary text-foreground flex items-center justify-center px-4 relative">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-2/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/homepage" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-primary">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <span className="font-display font-bold text-xl text-foreground">Futcatively</span>
          </Link>
          <h1 className="font-display font-bold text-3xl text-foreground mb-2">Welcome back</h1>
          <p className="text-muted text-sm">
            Sign in as {selectedRole === 'developer' ? 'Developer' : 'Client'}
          </p>
        </div>

        {/* Role Selector */}
        <div className="glass-panel rounded-2xl p-2 mb-6 flex gap-2">
          <button
            onClick={() => setSelectedRole('developer')}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              selectedRole === 'developer'
                ? 'bg-accent/20 text-accent border border-accent/30'
                : 'text-muted hover:text-foreground hover:bg-white/5'
            }`}
          >
            👨‍💻 Developer
          </button>
          <button
            onClick={() => setSelectedRole('client')}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              selectedRole === 'client'
                ? 'bg-accent-2/20 text-purple-300 border border-accent-2/30'
                : 'text-muted hover:text-foreground hover:bg-white/5'
            }`}
          >
            🏢 Client
          </button>
        </div>

        {/* Demo Quick Login */}
        <div className="glass-panel rounded-2xl p-4 mb-6 border border-accent/20">
          <p className="text-xs text-muted font-mono-code mb-3 text-center">⚡ Quick Demo Login</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => quickLogin('developer')}
              className="px-3 py-2.5 bg-accent/10 hover:bg-accent/20 border border-accent/30 rounded-xl text-accent text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5"
            >
              <span>👨‍💻</span> Demo Developer
            </button>
            <button
              onClick={() => quickLogin('client')}
              className="px-3 py-2.5 bg-accent-2/10 hover:bg-accent-2/20 border border-accent-2/30 rounded-xl text-purple-300 text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5"
            >
              <span>🏢</span> Demo Client
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="glass-panel rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="ahmed@example.com"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm"
                autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-foreground/80">Password</label>
                <button type="button" className="text-xs text-accent hover:text-accent/80 transition-colors">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all text-sm pr-12"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl hover:opacity-90 transition-all duration-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Signing in...
                </>
              ) : (
                'Sign In →'
              )}
            </button>
          </form>

          {/* OAuth */}
          <div className="mt-6">
            <div className="relative flex items-center my-4">
              <div className="flex-grow border-t border-white/10" />
              <span className="mx-3 text-xs text-muted">or continue with</span>
              <div className="flex-grow border-t border-white/10" />
            </div>
            <button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 py-3 border border-white/10 rounded-xl text-sm text-foreground hover:bg-white/5 hover:border-white/20 transition-all duration-200 disabled:opacity-50"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {isLoading ? 'Connecting...' : 'Continue with Google'}
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-muted mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-accent hover:text-accent/80 font-medium transition-colors">
            Create one free →
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-primary text-foreground flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin w-8 h-8 text-accent mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-muted text-sm">Loading...</p>
        </div>
      </main>
    }>
      <LoginForm />
    </Suspense>
  );
}
