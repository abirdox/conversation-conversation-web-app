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

    // Set socket to state so context updates
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('✅ Connected:', newSocket.id);
      newSocket.emit('joinRooms', {}, (response: any) => {
        console.log('Server responded to joinRooms:', response);
      });
    });

    newSocket.on('connect_error', (err: any) => {
      console.error('❌ Connection error:', err.message);
    });

    return () => {
      newSocket.disconnect();
      setSocket(null);
    };
  }, [authToken]);


  const value = {
    socket
  }

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
}
