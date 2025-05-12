import { ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

type LoginHandlerProps = {
  children: ReactNode;
};

const LoginHandler: React.FC<LoginHandlerProps> = ({ children }) => {
  const { isAuthenticated, login, isLoading } = useAuth();
  const navigate = useNavigate();

  console.log( isAuthenticated, login, isLoading )

  useEffect(() => {
    // If already authenticated, redirect to home
    if (isAuthenticated && !isLoading) {
      navigate('/conversation');
      return;
    }

    // Check for token in URL
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      // Clean up URL without reloading the page
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);

      // Process login with token
      login(token);
    }
  }, [isAuthenticated, isLoading, login, navigate]);

  // Redirect to homepage after processing token
  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        navigate('/conversation');
      } else {
        navigate('/');
      }
    }
  }, [isAuthenticated, isLoading, navigate]);

  return (
    <>
      {children}
    </>
  ); // This component doesn't render anything
}

export default LoginHandler;