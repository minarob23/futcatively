'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  nameAr?: string;
  role: 'developer' | 'client';
  avatar?: string;
  verificationLevel?: 'Unverified' | 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  fqsScore?: number;
  githubUsername?: string;
  location?: string;
  title?: string;
  joinedAt: string;
  completedProjects?: number;
  totalEarnings?: number;
  skills?: string[];
  savedDevelopers?: string[];
  solvedChallenges?: string[];
  proposals?: {
    projectId: string;
    projectTitle: string;
    status: 'pending' | 'accepted' | 'rejected';
    bidAmount: number;
    date: string;
  }[];
  activeProjects?: {
    id: string;
    title: string;
    client: string;
    progress: number;
    earnings: number;
    deadline: string;
  }[];
  postedProjects?: string[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: 'developer' | 'client';
  title?: string;
  location?: string;
  skills?: string[];
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_ACCOUNTS: User[] = [
  {
    id: 'dev-demo-1',
    email: 'ahmed@futcatively.com',
    name: 'Ahmed Al-Rashidi',
    nameAr: 'أحمد الراشدي',
    role: 'developer',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_19fc6fd66-1763295153077.png',
    verificationLevel: 'Platinum',
    fqsScore: 96,
    githubUsername: 'ahmedalrashidi',
    location: 'Riyadh, Saudi Arabia',
    title: 'Full-Stack Engineer',
    joinedAt: '2022-01-15',
    completedProjects: 94,
    totalEarnings: 142000,
    skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'AWS'],
    savedDevelopers: [],
    solvedChallenges: ['c1', 'c2', 'c3', 'c7', 'c8'],
    proposals: [
      { projectId: 'p1', projectTitle: 'E-commerce Platform for Fashion Brand', status: 'accepted', bidAmount: 12000, date: '2026-03-28' },
      { projectId: 'p4', projectTitle: 'DevOps Infrastructure Setup on AWS', status: 'pending', bidAmount: 16000, date: '2026-04-01' },
      { projectId: 'p9', projectTitle: 'Arabic E-Learning Platform', status: 'rejected', bidAmount: 55000, date: '2026-03-25' }
    ],
    activeProjects: [
      { id: 'ap1', title: 'E-commerce Platform — Al-Mawrid Fashion', client: 'Al-Mawrid Fashion', progress: 65, earnings: 7800, deadline: '2026-07-01' },
      { id: 'ap2', title: 'Custom API Integration — Jarir', client: 'Jarir Bookstore', progress: 30, earnings: 4500, deadline: '2026-06-15' }
    ],
    postedProjects: []
  },
  {
    id: 'client-demo-1',
    email: 'client@futcatively.com',
    name: 'Mohammed Al-Faisal',
    nameAr: 'محمد الفيصل',
    role: 'client',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_1bccea856-1772116605176.png',
    location: 'Dubai, UAE',
    joinedAt: '2023-03-10',
    savedDevelopers: ['1', '2', '4', '10'],
    postedProjects: ['p3', 'p7'],
    proposals: [],
    activeProjects: [
      { id: 'ap3', title: 'React Native Super App', client: 'Emirates NBD Digital Lab', progress: 40, earnings: 34000, deadline: '2026-10-01' }
    ]
  }
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('futcatively_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {}
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 800));
    const found = DEMO_ACCOUNTS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found && password.length >= 6) {
      setUser(found);
      localStorage.setItem('futcatively_user', JSON.stringify(found));
      return { success: true };
    }
    const storedUsers: User[] = JSON.parse(localStorage.getItem('futcatively_registered_users') || '[]');
    const registered = storedUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (registered) {
      setUser(registered);
      localStorage.setItem('futcatively_user', JSON.stringify(registered));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password. Try: ahmed@futcatively.com / client@futcatively.com with any 6+ char password.' };
  };

  const register = async (data: RegisterData) => {
    await new Promise(r => setTimeout(r, 1000));
    if (data.password.length < 6) return { success: false, error: 'Password must be at least 6 characters' };
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      role: data.role,
      title: data.title || (data.role === 'developer' ? 'Software Developer' : 'Client'),
      location: data.location || '',
      skills: data.skills || [],
      verificationLevel: 'Unverified',
      fqsScore: 0,
      joinedAt: new Date().toISOString().split('T')[0],
      completedProjects: 0,
      totalEarnings: 0,
      savedDevelopers: [],
      solvedChallenges: [],
      proposals: [],
      activeProjects: [],
      postedProjects: []
    };
    const existing: User[] = JSON.parse(localStorage.getItem('futcatively_registered_users') || '[]');
    if (existing.find(u => u.email === data.email)) {
      return { success: false, error: 'Email already registered' };
    }
    existing.push(newUser);
    localStorage.setItem('futcatively_registered_users', JSON.stringify(existing));
    setUser(newUser);
    localStorage.setItem('futcatively_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('futcatively_user');
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('futcatively_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
