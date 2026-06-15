
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/lib/types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem('uniplato_auth');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = (email: string) => {
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: email,
      name: email === 'admin@uch.edu.pe' ? 'Administrador UCH' : 'Jon Ortiz Ho',
      role: email === 'admin@uch.edu.pe' ? 'admin' : 'student',
    };
    localStorage.setItem('uniplato_auth', JSON.stringify(mockUser));
    setUser(mockUser);
    router.push('/');
  };

  const logout = () => {
    localStorage.removeItem('uniplato_auth');
    setUser(null);
    router.push('/login');
  };

  return { user, loading, login, logout };
}
