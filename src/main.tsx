import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ApolloProvider } from '@apollo/client';
import { unifiedClient } from './utils/apolloClient.ts';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ApolloProvider client={unifiedClient}>
    <StrictMode>
      <App />
    </StrictMode>
  </ApolloProvider>
);
