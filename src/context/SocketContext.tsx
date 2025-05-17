import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import io, { Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';

interface SocketContextType {
  socket: typeof Socket | null;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export function SocketProvider({ children }: { children: ReactNode }) {
  const { authToken } = useAuth();
  const [socket, setSocket] = useState<typeof Socket | null>(null);

  useEffect(() => {
    if (!authToken) return;

    const newSocket = io(import.meta.env.VITE_SOCKET_BASE, {
      auth: { authToken },
    });

    console.log('📱 Attempting to connect...');

    newSocket.on('connect', () => {
      console.log('✅ Connected:', newSocket.id);
      newSocket.emit('joinRooms', {}, (response: any) => {
        console.log('📥 joinRooms server response:', response);
      });
    });

    newSocket.on('connect_error', (err: any) => {
      console.error('❌ Connection error:', err.message);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
      setSocket(null);
    };
  }, [authToken]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
}
