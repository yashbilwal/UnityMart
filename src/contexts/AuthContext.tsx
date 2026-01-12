import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ user: User | null; error: string | null }>;
  register: (email: string, password: string, fullName: string, phone?: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const storedUser = localStorage.getItem('unitymart_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  };

  const login = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      if (error) {
        return { user: null, error: 'Login failed. Please try again.' };
      }

      if (!data) {
        return { user: null, error: 'Invalid email or password.' };
      }

      if (data.password_hash !== password) {
        return { user: null, error: 'Invalid email or password.' };
      }

      const userObj: User = {
        id: data.id,
        email: data.email,
        full_name: data.full_name,
        phone: data.phone,
        is_admin: data.is_admin,
        created_at: data.created_at,
      };

      setUser(userObj);
      localStorage.setItem('unitymart_user', JSON.stringify(userObj));

      return { user: userObj, error: null };
    } catch (error) {
      return { user: null, error: 'An error occurred. Please try again.' };
    }
  };

  const register = async (email: string, password: string, fullName: string, phone?: string) => {
    try {
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('email', email)
        .maybeSingle();

      if (existingUser) {
        return { error: 'Email already registered.' };
      }

      const { error } = await supabase
        .from('users')
        .insert([
          {
            email,
            password_hash: password,
            full_name: fullName,
            phone,
            is_admin: false,
          },
        ]);

      if (error) {
        return { error: 'Registration failed. Please try again.' };
      }

      return { error: null };
    } catch (error) {
      return { error: 'An error occurred. Please try again.' };
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('unitymart_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAdmin: user?.is_admin || false,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
