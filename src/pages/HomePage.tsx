import { useNavigate } from 'react-router-dom';
import { MessageSquare, Video, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/shared/Button';

function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  console.log("isLoading: ", isLoading)

  const redirectToLogin = () => {
    const appUrl = window.location.origin;
    const from = btoa(appUrl);
    const redirectURL = `${import.meta.env.VITE_AUTH_APP}/login?from=${from}`;
    console.log(appUrl, from, redirectURL)

    window.location.href = redirectURL;
  };

  const features = [
    {
      icon: <MessageSquare size={24} className="text-indigo-600" />,
      title: 'Messaging',
      description: 'Send text, images, voice messages, stickers and more with private and group chats.',
    },
    {
      icon: <Video size={24} className="text-indigo-600" />,
      title: 'Voice & Video Calls',
      description: 'Connect with crystal clear audio and video calls, one-on-one or with groups.',
    },
    {
      icon: <Users size={24} className="text-indigo-600" />,
      title: 'Connections',
      description: 'Find and connect with friends, colleagues, and new acquaintances.',
    },
  ];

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
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-16 px-4 text-center bg-gradient-to-br from-indigo-50 to-white">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to <span className="text-indigo-600">MuMu</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
          Connect, chat, and collaborate with friends and colleagues through text, voice, and video.
        </p>

        {isAuthenticated ? (
          <Button
            onClick={() => navigate('/conversation')}
            size="lg"
          >
            Go to Messages
          </Button>
        ) : (
          <Button
            onClick={redirectToLogin}
            size="lg"
          >
            Log In to Continue
          </Button>
        )}
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Everything You Need to Stay Connected
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="mb-4 p-3 inline-block bg-indigo-50 rounded-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-indigo-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to get started?
          </h2>
          <p className="mb-8 text-indigo-100">
            Join MuMu today and experience a new way to connect with the people who matter most.
          </p>

          {!isAuthenticated && (
            <Button
              variant="outline"
              size="lg"
              onClick={redirectToLogin}
              className="bg-white text-indigo-600 hover:bg-indigo-50 border-none"
            >
              Log In Now
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;