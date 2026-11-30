import React, { createContext, useContext, useEffect, useState } from 'react';
import { isValidPassword } from '@/data/passwords';

export type User = {
  id?: string;
  username: string;
  serial?: string;
  code: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // التحقق من وجود جلسة مسجلة في المتصفح
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        const codeToCheck = parsed?.code || parsed?.username;
        if (codeToCheck && isValidPassword(codeToCheck)) {
          setUser({
            id: codeToCheck,
            username: codeToCheck,
            code: codeToCheck,
            serial: codeToCheck,
          });
        } else {
          localStorage.removeItem('user');
        }
      }
    } catch (e) {
      // ignore
    }
    setLoading(false);
  }, []);

  const signIn = async (password: string) => {
    try {
      const trimmed = (password || '').trim().toUpperCase();
      if (!trimmed) {
        return { success: false, error: 'يرجى إدخال كلمة المرور أو كود الدخول' };
      }

      if (!isValidPassword(trimmed)) {
        return { success: false, error: 'كلمة المرور غير صحيحة، يرجى التأكد من الكود والمحاولة مجددًا' };
      }

      const newUser: User = {
        id: trimmed,
        username: trimmed,
        code: trimmed,
        serial: trimmed,
      };

      setUser(newUser);
      try {
        localStorage.setItem('user', JSON.stringify(newUser));
      } catch (e) {
        // ignore
      }

      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'حدث خطأ أثناء تسجيل الدخول' };
    }
  };

  const signOut = () => {
    setUser(null);
    try {
      localStorage.removeItem('user');
    } catch (e) {}
    try {
      window.location.href = '/login';
    } catch (e) {}
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
