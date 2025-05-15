import { ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

type LoginHandlerProps = {
  children: ReactNode;
};

const LoginHandler: React.FC<LoginHandlerProps> = ({ children }) => {
  const { isAuthenticated, login, isLoading, setAuthToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      // navigate('/conversation');
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token') ?? '';
    localStorage.setItem('token', token)
    setAuthToken(token)
    if (token) {
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
      login(token);
    }
  }, [isAuthenticated, isLoading, login, navigate]);

  useEffect(() => {
    // if (!isLoading) {
    //   if (isAuthenticated) {
    //     navigate('/conversation');
    //   } else {
    //     navigate('/');
    //   }
    // }
  }, [isAuthenticated, isLoading, navigate]);
  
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