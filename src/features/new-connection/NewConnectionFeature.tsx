import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { PlatformUser } from '../../context/AuthContext';

export const getStaticPlatformUsers = (): PlatformUser[] => [
  {
    id: '1',
    displayName: 'Abir Hosen',
    profilePicture: 'https://i.pravatar.cc/150?img=1',
    bio: 'AI Engineer at AbDox',
    permissions: ['user'],
  },
  {
    id: '2',
    displayName: 'Jane Doe',
    profilePicture: 'https://i.pravatar.cc/150?img=2',
    bio: 'Frontend Developer',
    permissions: ['user'],
  },
  {
    id: '3',
    displayName: 'John Smith',
    profilePicture: 'https://i.pravatar.cc/150?img=3',
    bio: 'Product Designer',
    permissions: ['user'],
  },
];

const NewConnectionFeature: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<PlatformUser[] | null>(null);

  const handleSearch = () => {
    const result = getStaticPlatformUsers().filter(user =>
      user.displayName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setUsers(result);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleConnect = (userId: string) => {
    console.log(`Connecting to user ${userId}`);
    // Add your actual connection logic here
  };

  return (
    <div className="h-full flex flex-col">
      {/* Search Bar - Fixed */}
      <div className="px-4 py-2 border-b dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-900 z-10">
        <div className="relative flex items-center">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
            className="block w-full pl-10 pr-10 py-2 border dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-200"
          />
          <button
            onClick={handleSearch}
            className="absolute right-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            Search
          </button>
        </div>
      </div>

      {/* Scrollable List or Placeholder */}
      <div className="flex-1 overflow-y-auto">
        {users ? (
          <ul>
            {users.map((user) => (
              <li
                key={user.id}
                className="px-4 py-3 flex items-center hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors duration-200"
              >
                <div className="relative mr-3">
                  <img
                    src={user.profilePicture || '/default-avatar.png'}
                    alt={user.displayName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-medium truncate text-gray-900 dark:text-white">
                      {user.displayName}
                    </h3>
                  </div>
                  {user.bio && (
                    <p className="text-sm truncate max-w-[200px] text-gray-600 dark:text-gray-300">
                      {user.bio}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleConnect(user.id)}
                  className="ml-4 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md transition-all"
                >
                  Connect
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            Search for connection
          </div>
        )}
      </div>
    </div>
  );
};

export default NewConnectionFeature;
