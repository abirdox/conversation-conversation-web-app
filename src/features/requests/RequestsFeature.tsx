import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';

export interface PlatformUser {
  id: string;
  displayName: string;
  profilePicture?: string;
  isDeleted?: boolean;
  bio?: string;
}

type TabType = 'sent' | 'received' | 'following' | 'followers';

const TAB_LABELS: { label: string; type: TabType }[] = [
  { label: 'Sent Request', type: 'sent' },
  { label: 'Received Request', type: 'received' },
  { label: 'Following', type: 'following' },
  { label: 'Followers', type: 'followers' },
];

interface RequestsFeatureProps {
}

const RequestsFeature: React.FC<RequestsFeatureProps> = ({ }) => {
  const [activeTab, setActiveTab] = useState<TabType>('sent');
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<PlatformUser[]>([]);

  // Dummy fetch function
  const fetchUsers = async (type: TabType, status: string): Promise<PlatformUser[]> => {
    console.log(`Fetching users for ${type} with status ${status}`);
    return [
      {
        id: '1',
        displayName: 'Alice Johnson',
        bio: 'Frontend Engineer',
        profilePicture: '/default-avatar.png',
      },
      {
        id: '2',
        displayName: 'Bob Smith',
        bio: 'Backend Developer',
        profilePicture: '/default-avatar.png',
      },
      {
        id: '3',
        displayName: 'Charlie Doe',
        bio: 'UI/UX Designer',
        profilePicture: '/default-avatar.png',
      },
      {
        id: '3',
        displayName: 'Charlie Doe',
        bio: 'UI/UX Designer',
        profilePicture: '/default-avatar.png',
      },
      {
        id: '3',
        displayName: 'Charlie Doe',
        bio: 'UI/UX Designer',
        profilePicture: '/default-avatar.png',
      },
      {
        id: '3',
        displayName: 'Charlie Doe',
        bio: 'UI/UX Designer',
        profilePicture: '/default-avatar.png',
      },
      {
        id: '3',
        displayName: 'Charlie Doe',
        bio: 'UI/UX Designer',
        profilePicture: '/default-avatar.png',
      },
    ];
  };

  const onAction = (id: string, tab: TabType): void => {
    console.log(`Action clicked for user ${id} on tab ${tab}`);
  };


  useEffect(() => {
    const loadUsers = async () => {
      const data = await fetchUsers(activeTab, 'active');
      setUsers(data);
      setFilteredUsers(data);
    };
    loadUsers();
  }, [activeTab]);

  const handleSearch = () => {
    if (!searchTerm) {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(
        users.filter((u) =>
          u.displayName.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="h-full flex flex-col">
      {/* Tabs - Fixed */}
      <div className="sticky top-0 bg-white dark:bg-gray-900 z-20 px-4 pt-4">
        <div className="flex overflow-x-auto border-b dark:border-gray-700 mb-2">
          {TAB_LABELS.map(({ label, type }) => (
            <button
              key={type}
              onClick={() => {
                setActiveTab(type);
                setSearchTerm('');
              }}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === type
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-600 dark:text-gray-300 hover:text-blue-500'
                }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-2 border-b dark:border-gray-700 sticky top-12 bg-white dark:bg-gray-900 z-10">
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

      {/* User List */}
      <div className="flex-1 overflow-y-auto">
        {filteredUsers.length > 0 ? (
          <ul>
            {filteredUsers.map((user) => (
              <li
                key={user.id}
                className="px-4 py-3 flex items-center hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors duration-200"
              >
                <img
                  src={user.profilePicture || '/default-avatar.png'}
                  alt={user.displayName}
                  className="w-12 h-12 rounded-full object-cover mr-3"
                />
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
                  onClick={() => onAction(user.id, activeTab)}
                  className="ml-4 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md transition-all"
                >
                  {activeTab === 'sent'
                    ? 'Cancel'
                    : activeTab === 'received'
                      ? 'Accept'
                      : activeTab === 'following'
                        ? 'Unfollow'
                        : 'Follow Back'}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestsFeature;
