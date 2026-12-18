'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { Lock, Mail, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setupError = searchParams.get('error') === 'supabase_unconfigured';

  const [email, setEmail] = useState('abhinavchandra.lakavath@gmail.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const supabaseReady = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const supabase = createClient();
    if (!supabase) {
      setErrorMsg('Supabase environment variables are not configured in .env.local yet.');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user) {
        setErrorMsg(error?.message || 'Invalid credentials.');
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setErrorMsg('Failed to sign in. Please verify your network connection.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white flex items-center justify-center p-4">
      <div className="bg-brand-surface border border-white/10 rounded-3xl p-7 sm:p-10 max-w-md w-full shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-brand-primary/20 text-brand-accent rounded-2xl flex items-center justify-center mx-auto border border-brand-primary/30">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">
            ABHI GLOBAL <span className="text-brand-accent">ADMIN</span>
          </h1>
          <p className="text-xs text-gray-400">
            Private Order Acceptance, Proforma PDF Dispatch &amp; Spot Rate Console
          </p>
        </div>

        {(setupError || !supabaseReady) && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 text-xs text-amber-200 space-y-1.5">
            <div className="font-black flex items-center gap-1.5 text-amber-400">
              <AlertTriangle className="h-4 w-4 shrink-0" /> Supabase Setup Required
            </div>
            <p className="leading-relaxed">
              Add <code className="text-white">NEXT_PUBLIC_SUPABASE_URL</code>,{' '}
              <code className="text-white">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{' '}
              <code className="text-white">ADMIN_EMAIL</code> to <code className="text-white">.env.local</code>, run{' '}
              <code className="text-white">supabase/schema.sql</code>, and create your Admin user in Supabase Auth.
            </p>
          </div>
        )}

        {errorMsg && (
          <div className="bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-bold p-3 rounded-xl">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              Authorized Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-brand-dark border border-white/15 rounded-xl pl-9 pr-3 py-3 text-white focus:outline-none focus:border-brand-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••••••"
                className="w-full bg-brand-dark border border-white/15 rounded-xl pl-9 pr-3 py-3 text-white focus:outline-none focus:border-brand-accent"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !supabaseReady}
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-extrabold py-3.5 rounded-xl uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Admin Portal'} <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center pt-2 border-t border-white/10">
          <Link href="/" className="text-xs text-gray-400 hover:text-brand-accent font-bold">
            ← Return to Public Portal (ipmchillies.com)
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-dark" />}>
      <AdminLoginForm />
    </Suspense>
  );
}
