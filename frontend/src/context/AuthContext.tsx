// Synchronize Firebase identity with backend roles and expose account actions.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { auth } from '../firebase';
import { authApi } from '../api/account';

export type UserRole = 'SUPER_ADMIN' | 'ORG_ADMIN' | 'ADMIN' | 'ELECTION_ADMIN' | 'OBSERVER' | 'AUDITOR' | 'VOTER' | null;

interface AuthContextType {
  user: User | null;
  loading: boolean;
  role: UserRole;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const rolePriority = ['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN', 'OBSERVER', 'AUDITOR', 'VOTER'] as const;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<UserRole>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(true);

      if (firebaseUser) {
        try {
          const { user: syncedUser } = await authApi.syncUser(firebaseUser);
          // Normalize the legacy ADMIN name before selecting the most privileged role.
          const roles = syncedUser.roles.map(({ role }) => role.name === 'ADMIN' ? 'ORG_ADMIN' : role.name);
          setRole(rolePriority.find(role => roles.includes(role)) ?? 'VOTER');
        } catch (error) {
          console.error('Failed to synchronize account:', error);
          setRole('VOTER');
        }
      } else {
        setRole(null);
      }
      setLoading(false);
    });
  }, []);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const register = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, role, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider.');
  return context;
}
