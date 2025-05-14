import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CREATE_PLATFORM_USER_BY_ID, FIND_PLATFORM_USER_BY_ID } from '../utils/apis';
import { useLazyQuery, useMutation } from '@apollo/client';

// Types
export interface User {
  id: string;
  email: string;
  name?: string;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>
  login: (token: string) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  authToken: string;
  setAuthToken: React.Dispatch<React.SetStateAction<string>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authToken, setAuthToken] = useState<string>('');

  const [findPlatformUserById] = useLazyQuery(FIND_PLATFORM_USER_BY_ID);
  const [createPlatformUser] = useMutation(CREATE_PLATFORM_USER_BY_ID);

  useEffect(() => {
    const storedUser = localStorage.getItem('mumu_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('mumu_user');
      }
    }
    setIsLoading(false);
  }, []);

  const parseToken = (token: string): User | null => {
    try {
      const tokenParts = token.split('.');
      if (tokenParts.length !== 3) {
        throw new Error('Invalid token format');
      }
      const payload = JSON.parse(atob(tokenParts[1]));
      return {
        id: payload.id,
        email: payload.email,
        name: payload.name,
        permissions: payload.permissions || ['chat.basic'] // Default permissions
      };
    } catch (error) {
      console.error('Token parsing error:', error);
      return null;
    }
  };

  const verifyUserInDatabase = async (user: User, token: string): Promise<User | null> => {
    let platform_user_api_response = await findPlatformUserById({
      variables: {
        id: user?.id
      },
      context: {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    })
    if (platform_user_api_response.error) return null;

    const { data, response } = platform_user_api_response.data.findPlatformUserById
    if (response.isOk) {
      if (data) {
        return data
      } else {
        const create_platform_user = await createPlatformUser({
          variables: { input: { id: user?.id, displayName: "Empty" } },
          context: {
            headers: {
              Authorization: `Bearer ${token}`, // optional
            }
          }
        });
        if (create_platform_user.errors) return null;
        const { data: created_data } = create_platform_user.data.createPlatformUserById
        return created_data
      }
    } else {
      return null
    }
  };

  const login = async (token: string) => {
    setIsLoading(true);
    const parsedUser = parseToken(token);
    if (!parsedUser) {
      setIsLoading(false);
      return;
    }
    try {
      const verifiedUser = await verifyUserInDatabase(parsedUser, token);
      setUser(verifiedUser);
      localStorage.setItem('mumu_user', JSON.stringify(verifiedUser));
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const redirectToLogout = () => {
    const appUrl = window.location.origin;
    const from = btoa(appUrl);
    const redirectURL = `https://abdoxauth.netlify.app/logout?from=${from}`;
    console.log(appUrl, from, redirectURL)
    window.open(redirectURL, '_blank');
  };

  const logout = () => {
    redirectToLogout()
    localStorage.removeItem('mumu_user');
    setUser(null);
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return user.permissions.includes(permission);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    setIsLoading,
    login,
    logout,
    hasPermission,
    authToken,
    setAuthToken
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-indigo-600 text-2xl font-semibold">
          MuMu
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}