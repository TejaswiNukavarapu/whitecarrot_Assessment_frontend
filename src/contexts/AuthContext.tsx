import React, { createContext, useContext, ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Profile, UserRole, Company } from '@/types/careers';

interface AuthContextType {
  user: Profile | null;
  session: null;
  profile: Profile | null;
  roles: UserRole[];
  company: Company | null;
  isLoading: boolean;
  isRecruiter: boolean;
  isCandidate: boolean;
  isAdmin: boolean;
  hasRole: (role: 'admin' | 'recruiter' | 'candidate') => boolean;
  signUp: (email: string, password: string, fullName?: string) => Promise<any>;
  signIn: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<any>;
  refetchUserData: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
