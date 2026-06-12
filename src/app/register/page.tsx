'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

const SKILLS_OPTIONS = ['React', 'Node.js', 'Python', 'TypeScript', 'Flutter', 'AWS', 'Docker', 'Go', 'Java', 'PostgreSQL', 'MongoDB', 'GraphQL', 'Vue.js', 'Laravel', 'PHP', 'Kotlin', 'Swift', 'Solidity'];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'developer' | 'client' | ''>('');
  const [form, setForm] = useState({ email: '', password: '', confirmPassword: '', name: '', title: '', location: '', skills: [] as string[] });
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const toggleSkill = (skill: string) => {
    setForm(f => ({ ...f, skills: f.skills.includes(skill) ? f.skills.filter(s => s !== skill) : [...f.skills, skill] }));
  };

  const handleGoogleSignup = async () => {
    if (!role) {
      toast.error('Please select your role first');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate Google OAuth flow
    setTimeout(async () => {
      const googleUser = {
        email: 'user@gmail.com',
        name: 'Google User',
        password: 'google-oauth-token',
        confirmPassword: 'google-oauth-token',
        avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png',
        role: role,
        location: '',
        title: role === 'developer' ? 'Software Developer' : '',
        skills: role === 'developer' ? ['React', 'Node.js', 'TypeScript'] : [],
      };
      
      const result = await register(googleUser);
      setIsLoading(false);
      
      if (result.success) {
        toast.success('Account created with Google! 🚀');
        router.push(role === 'developer' ? '/dashboard/developer' : '/dashboard/client');
      } else {
        toast.error(result.error || 'Registration failed');
      }
    }, 1500);
  };

  const handleSubmit = async () => {
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    if (!form.email || !form.name) { toast.error('Please fill in all required fields'); return; }
    setIsLoading(true);
    const result = await register({ ...form, role: role as 'developer' | 'client' });
    setIsLoading(false);
    if (result.success) {
      toast.success('Account created! Welcome to Futcatively 🚀');
      router.push(role === 'developer' ? '/dashboard/developer' : '/dashboard/client');
    } else {
      toast.error(result.error || 'Registration failed');
    }
  };

  return (
    <main className="min-h-screen bg-primary text-foreground flex items-center justify-center px-4 py-12 relative">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent-2/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/homepage" className="inline-flex items-center gap-2 mb-5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-primary"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="font-display font-bold text-xl text-foreground">Futcatively</span>
          </Link>
          <h1 className="font-display font-bold text-3xl text-foreground mb-2">Create your account</h1>
          <p className="text-muted text-sm">Join 12,400+ developers and clients</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${step >= s ? 'bg-accent text-primary' : 'bg-surface border border-white/10 text-muted'}`}>{s}</div>
              {s < 3 && <div className={`w-12 h-0.5 transition-all duration-300 ${step > s ? 'bg-accent' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-8">
          {/* Step 1: Role Selection */}
          {step === 1 && (
            <div>
              <h2 className="font-display font-semibold text-xl text-foreground mb-6 text-center">I want to...</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'developer', emoji: '👨‍💻', title: 'Work as Developer', desc: 'Find projects, get hired, earn more' },
                  { value: 'client', emoji: '🏢', title: 'Hire Developers', desc: 'Post projects, find talent, build fast' }
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setRole(opt.value as 'developer' | 'client')}
                    className={`p-6 rounded-2xl border-2 text-left transition-all duration-200 group hover:-translate-y-1 ${role === opt.value ? 'border-accent bg-accent/10' : 'border-white/10 hover:border-white/20 bg-surface/30'}`}
                  >
                    <div className="text-3xl mb-3">{opt.emoji}</div>
                    <div className="font-display font-semibold text-foreground text-sm mb-1">{opt.title}</div>
                    <div className="text-muted text-xs">{opt.desc}</div>
                  </button>
                ))}
              </div>
              <button
                onClick={() => role && setStep(2)}
                disabled={!role}
                className="w-full mt-6 py-3.5 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 text-sm"
              >
                Continue →
              </button>

              {/* Google Sign Up */}
              <div className="relative flex items-center my-5">
                <div className="flex-grow border-t border-white/10" />
                <span className="mx-3 text-xs text-muted">or</span>
                <div className="flex-grow border-t border-white/10" />
              </div>

              <button
                onClick={handleGoogleSignup}
                disabled={!role || isLoading}
                className="w-full flex items-center justify-center gap-3 py-3 border border-white/10 rounded-xl text-sm text-foreground hover:bg-white/5 hover:border-white/20 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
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
          )}

          {/* Step 2: Account Details */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-display font-semibold text-xl text-foreground mb-5">Account details</h2>
              {[
                { label: 'Full Name *', key: 'name', type: 'text', placeholder: 'Ahmed Al-Rashidi' },
                { label: 'Email address *', key: 'email', type: 'email', placeholder: 'ahmed@example.com' },
                { label: 'Password *', key: 'password', type: 'password', placeholder: '••••••••' },
                { label: 'Confirm Password *', key: 'confirmPassword', type: 'password', placeholder: '••••••••' },
                { label: 'Location', key: 'location', type: 'text', placeholder: 'Riyadh, Saudi Arabia' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block text-xs font-medium text-foreground/70 mb-1.5">{field.label}</label>
                  <input
                    type={field.type}
                    value={form[field.key as keyof typeof form] as string}
                    onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-2.5 text-foreground placeholder-muted focus:outline-none focus:border-accent/50 transition-all text-sm"
                  />
                </div>
              ))}
              {role === 'developer' && (
                <div>
                  <label className="block text-xs font-medium text-foreground/70 mb-1.5">Professional Title</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                    placeholder="Full-Stack Engineer"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-2.5 text-foreground placeholder-muted focus:outline-none focus:border-accent/50 transition-all text-sm"
                  />
                </div>
              )}
              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep(1)} className="flex-1 py-3 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground transition-colors">← Back</button>
                <button onClick={() => form.email && form.password && form.name ? setStep(3) : toast.error('Fill required fields')} className="flex-1 py-3 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl text-sm hover:opacity-90 transition-all">Continue →</button>
              </div>
            </div>
          )}

          {/* Step 3: Skills (for devs) or Confirm */}
          {step === 3 && (
            <div>
              {role === 'developer' ? (
                <>
                  <h2 className="font-display font-semibold text-xl text-foreground mb-2">Your tech skills</h2>
                  <p className="text-muted text-sm mb-5">Select your primary skills (pick 3-8)</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {SKILLS_OPTIONS.map(skill => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${form.skills.includes(skill) ? 'bg-accent/20 text-accent border-accent/40' : 'bg-surface/30 text-muted border-white/10 hover:border-white/20'}`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="font-display font-semibold text-xl text-foreground mb-5">Almost there!</h2>
                  <div className="glass-panel-subtle rounded-xl p-4 mb-5 space-y-2">
                    <div className="flex justify-between text-sm"><span className="text-muted">Name</span><span className="text-foreground">{form.name}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-muted">Email</span><span className="text-foreground">{form.email}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-muted">Role</span><span className="text-accent capitalize">{role}</span></div>
                  </div>
                </>
              )}

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 mb-5 text-xs text-muted">
                By creating an account, you agree to our{' '}
                <button className="text-accent">Terms of Service</button> and{' '}
                <button className="text-accent">Privacy Policy</button>.
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 py-3 border border-white/10 rounded-xl text-sm text-muted hover:text-foreground transition-colors">← Back</button>
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex-1 py-3 bg-gradient-to-r from-accent to-cyan-400 text-primary font-bold rounded-xl text-sm hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg> Creating...</>
                  ) : 'Create Account 🚀'}
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-muted mt-6">
          Already have an account?{' '}
          <Link href="/login" className="text-accent hover:text-accent/80 font-medium transition-colors">Sign in →</Link>
        </p>
      </div>
    </main>
  );
}
