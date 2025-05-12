import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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
  login: (token: string) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for user in localStorage on mount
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

  // Parse and process the JWT token
  const parseToken = (token: string): User | null => {
    try {
      // In a real app, you'd verify the token signature
      // This is a simplified version that just decodes base64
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

  // Mock function to create/verify the user in the database
  const verifyUserInDatabase = async (user: User): Promise<User> => {
    // In a real implementation, this would make an API call to:
    // 1. Check if the user exists in platform_user
    // 2. Create the user if they don't exist
    // 3. Fetch their permissions

    // For now, we'll simulate this with a delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const verifiedUser = {
          ...user,
          permissions: [
            'profile.view', 
            'profile.edit', 
            'chat.send', 
            'chat.receive', 
            'call.voice',
            'call.video',
            'connection.send',
            'connection.accept'
          ]
        };
        resolve(verifiedUser);
      }, 500);
    });
  };

  const login = async (token: string) => {
    setIsLoading(true);
    
    const parsedUser = parseToken(token);
    if (!parsedUser) {
      setIsLoading(false);
      return;
    }
    
    try {
      // Verify/create user in database
      const verifiedUser = await verifyUserInDatabase(parsedUser);
      
      // Store user in state and localStorage
      setUser(verifiedUser);
      localStorage.setItem('mumu_user', JSON.stringify(verifiedUser));
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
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
    login,
    logout,
    hasPermission
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook for easy context use
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}