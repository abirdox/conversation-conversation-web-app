import { ReactNode, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

type LoginHandlerProps = {
  children: ReactNode;
};

const LoginHandler: React.FC<LoginHandlerProps> = ({ children }) => {
  const { isAuthenticated, login, isLoading, logout } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token') ?? '';
    if (!isAuthenticated && token) {
      console.log("login")
      login(token);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-indigo-600 text-2xl font-semibold">
          MuMu
        </div>
      </div>
    );
  }

  return (
    <>
      {children}
    </>
  );
}

export default LoginHandler;