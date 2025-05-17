import { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import { CREATE_PLATFORM_USER_BY_ID, FIND_PLATFORM_USER_BY_ID } from '../utils/apis';
import { useLazyQuery, useMutation } from '@apollo/client';
import io, { Socket } from 'socket.io-client';

// Types
export interface User {
  id: string;
  email: string;
  name?: string;
  permissions: string[];
}

// Types
export interface PlatformUser {
  id: string;
  displayName: string;
  profilePicture?: string;
  isDeleted?: boolean;
  bio?: string;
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
  platformUser: PlatformUser | null;
  setPlatformUser: React.Dispatch<React.SetStateAction<PlatformUser | null>>
  socket: typeof Socket | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [platformUser, setPlatformUser] = useState<PlatformUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authToken, setAuthToken] = useState<string>('');
  const socketRef = useRef<typeof Socket | null>(null);

  const [findPlatformUserById] = useLazyQuery(FIND_PLATFORM_USER_BY_ID);
  const [createPlatformUser] = useMutation(CREATE_PLATFORM_USER_BY_ID);

  useEffect(() => {
    const storedUser = localStorage.getItem('mumu_user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      try {
        login(storedToken)
      } catch (error) {
        logout()
        setIsLoading(false);
      }
    } else {
      setIsLoading(false)
    }
  }, []);

  useEffect(() => {
    if (socketRef) {
      socketRef.current?.on("connect", () => {
        console.log("✅ Connected:", socketRef.current?.id);
        socketRef.current?.emit("joinRooms", {}, (response: any) => {
          console.log("Server responded to joinRooms:", response);
        });
      });

      socketRef.current?.on("connect_error", (err: any) => {
        console.error("❌ Connection error:", err.message);
      });
    }
  }, [socketRef])

  useEffect(() => {
    if (!authToken) return
    socketRef.current = io(import.meta.env.VITE_SOCKET_BASE, {
      auth: { authToken },
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [authToken]);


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
        setPlatformUser(data)
        return data
      } else {
        const create_platform_user = await createPlatformUser({
          variables: { input: { id: user?.id, displayName: "My Name" } },
          context: {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        });
        if (create_platform_user.errors) return null;
        const { data: created_data } = create_platform_user.data.createPlatformUserById
        setPlatformUser(created_data)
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
      if (verifiedUser) {
        setUser(verifiedUser);
        setAuthToken(token)
        localStorage.setItem('mumu_user', JSON.stringify(verifiedUser));
        localStorage.setItem('token', token)
        const cleanUrl = window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
        setIsLoading(false);
      } else {
        logout()
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
    } finally {
    }
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return user.permissions.includes(permission);
  };

  const redirectToLogout = () => {
    const appUrl = window.location.origin;
    const from = btoa(appUrl);
    const redirectURL = `${import.meta.env.VITE_AUTH_APP}/logout?from=${from}`;
    window.open(redirectURL, '_blank');
  };

  const logout = () => {
    redirectToLogout()
    setAuthToken('')
    setUser(null);
    localStorage.removeItem('mumu_user');
    localStorage.removeItem('token');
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
    setAuthToken,
    platformUser,
    setPlatformUser,
    socket: socketRef.current
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}