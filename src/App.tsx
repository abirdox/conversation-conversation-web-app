import { useEffect, useState } from 'react';
import GeneralTemplate from './templates/GeneralTemplate';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading (e.g., font loading, resources)
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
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
    <GeneralTemplate />
  );
}

export default App;