import React from 'react';
import MainPage from '../pages/MainPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../features/auth/ProtectedRoute';
import HomePage from '../pages/HomePage';
import LoginHandler from '../features/auth/LoginHandler';
import { ThemeProvider } from '../context/ThemeContext';
import { SocketProvider } from '../context/SocketContext';

const GeneralTemplate: React.FC = () => {

  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <SocketProvider>
            <LoginHandler>
              <Routes>
                <Route index element={<HomePage />} />
                <Route path="/conversation" element={
                  <ProtectedRoute>
                    <div className="h-screen bg-gray-50 flex items-center justify-center">
                      <div className="w-full h-full overflow-hidden">
                        <div className="w-full h-full">
                          <MainPage />
                        </div>
                      </div>
                    </div>
                  </ProtectedRoute>
                } />
              </Routes>
            </LoginHandler>
          </SocketProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default GeneralTemplate;