import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useLazyQuery, useMutation } from '@apollo/client';
import { CANCEL_CONNECTION_REQUEST, FIND_CONNECTIONS_QUERY, UPDATE_CONNECTION_REQUEST } from '../../utils/apis';
import { ConnectionStatus, ConnectionType } from '../../utils/types';
import { useAuth } from '../../context/AuthContext';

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
  // { label: 'Following', type: 'following' },
  // { label: 'Followers', type: 'followers' },
];

interface RequestsFeatureProps {
}

const RequestsFeature: React.FC<RequestsFeatureProps> = ({ }) => {
  const [activeTab, setActiveTab] = useState<TabType>('sent');
  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<PlatformUser[]>([]);
  const { authToken } = useAuth()
  const [fetchConnection, { }] = useLazyQuery(FIND_CONNECTIONS_QUERY, { fetchPolicy: 'network-only' })
  const [updateConnection] = useMutation(UPDATE_CONNECTION_REQUEST);
  const [cancelConnection] = useMutation(CANCEL_CONNECTION_REQUEST);

  // Dummy fetch function
  const fetchUsers = async (type: TabType, status: ConnectionStatus = ConnectionStatus.pending): Promise<PlatformUser[]> => {
    let direction: 'from' | 'to' = 'from';
    let connectionType: ConnectionType = ConnectionType.friend;

    if (type === 'sent' || type === 'following') {
      direction = 'from';
    } else if (type === 'received' || type === 'followers') {
      direction = 'to';
    }

    if (type === 'following' || type === 'followers') {
      connectionType = ConnectionType.follow;
    } else {
      connectionType = ConnectionType.friend;
    }

    const { data } = await fetchConnection({
      variables: {
        input: {
          direction,
          status,
          type: connectionType,
        },
      },
      context: {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      }
    });

    return data?.findConnectionsByStatusAndConnectionType?.data ?? [];
  };

  const handleDisconnect = async (addresseeId: string, type: ConnectionType = ConnectionType.friend) => {
    try {
      const { data: result } = await cancelConnection({
        variables: {
          cancelConnectionRequestInput: {
            addresseeId,
          },
        },
        context: {
          headers: {
            Authorization: `Bearer ${authToken}`, // if needed
          },
        },
      });

      if (result?.cancelConnectionRequest?.isOk) {
        setUsers((users: any) => users.filter((u: any) => u.id !== addresseeId))
        alert(result.cancelConnectionRequest.message);
      } else {
        alert(result?.cancelConnectionRequest?.message || 'Cancel failed');
      }
    } catch (err) {
      console.error('Error canceling connection:', err);
      alert('Something went wrong while canceling the request.');
    }
  };

  const handleConnectionRequest = async (
    status: ConnectionStatus,
    requesterId: string
  ) => {
    console.log(requesterId, status)
    try {
      const { data: result } = await updateConnection({
        variables: {
          updateConnectionRequestInput: {
            requesterId,
            status,
          },
        },
        context: {
          headers: {
            Authorization: `Bearer ${authToken}`, // Include this if your server uses auth headers
          },
        },
      });

      if (result?.updateConnectionRequest?.isOk) {
        setUsers(users.filter((u) => u.id !== requesterId));
        setFilteredUsers(users.filter((u) => u.id !== requesterId));
        alert(result.updateConnectionRequest.message);
      } else {
        alert(result?.updateConnectionRequest?.message || 'Failed to update connection');
      }
    } catch (err) {
      console.error('Error updating connection:', err);
      alert('Something went wrong while updating the connection request.');
    }
  };

  const onAction = (id: string, tab: TabType): void => {
    console.log(`Action clicked for user ${id} on tab ${tab}`);
  };

  useEffect(() => {
    const loadUsers = async () => {
      const data = await fetchUsers(activeTab, ConnectionStatus.pending);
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
                {/* <button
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
                </button> */}

                {activeTab === 'received' &&
                  <>
                    <button
                      onClick={() => handleConnectionRequest(ConnectionStatus.rejected, user.id)}
                      className="ml-4 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md transition-all"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => handleConnectionRequest(ConnectionStatus.accepted, user.id)}
                      className="ml-4 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md transition-all"
                    >
                      Accept
                    </button>
                  </>
                }

                {
                  activeTab === 'sent' && <button
                    onClick={() => handleDisconnect(user?.id)}
                    className="ml-4 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md transition-all"
                  >
                    Cancel
                  </button>
                }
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
