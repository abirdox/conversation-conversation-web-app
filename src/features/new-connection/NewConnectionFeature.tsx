import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useLazyQuery, useMutation } from '@apollo/client';
import { PlatformUser, useAuth } from '../../context/AuthContext';
import { CANCEL_CONNECTION_REQUEST, CREATE_CONNECTION, FIND_NEW_PLATFORM_USER_BY_DISPLAY_NAME } from '../../utils/apis';
import { ConnectionType } from '../../utils/types';

const NewConnectionFeature: React.FC = () => {
  const { platformUser, authToken } = useAuth()
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<any[] | null>(null);
  const [fetchUsers, { loading }] = useLazyQuery(FIND_NEW_PLATFORM_USER_BY_DISPLAY_NAME, { fetchPolicy: 'network-only', });
  const [createConnection] = useMutation(CREATE_CONNECTION);
  const [cancelConnection] = useMutation(CANCEL_CONNECTION_REQUEST);

  console.log("users: ", users)
  const handleSearch = async () => {
    if (!searchTerm.trim()) return;
    try {
      const { data } = await fetchUsers({
        variables: { displayName: searchTerm },
        context: {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      });
      if (data?.findNewPlatformUserByDisplayName?.response?.isOk) {
        setUsers(data.findNewPlatformUserByDisplayName.data.map((d: any) => { return { ...d, friend: false, follow: false } }));
      } else {
        setUsers([]);
      }
    } catch (err) {
      console.error('Error fetching users:', err);
      setUsers([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleConnect = async (addresseeId: string, type: ConnectionType = ConnectionType.friend) => {
    try {
      const requesterId = platformUser?.id
      const { data: result } = await createConnection({
        variables: {
          createConnectionInput: {
            requesterId,
            addresseeId,
            type: type
          },
        },
        context: {
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      });

      if (result?.createConnection?.response?.isOk) {
        // if (true) {

        setUsers((users: any) => users.map((u: any) => {

          if (u.id == addresseeId) {
            let friend = u?.friend ?? false
            let follow = u?.follow ?? false

            if (type == 'friend') {
              friend = true
            }
            if (type == 'follow') {
              follow = true
            }
            return { ...u, friend, follow }

          } else return u

        }));
        alert(result.createConnection.response.message);
      } else {
        alert(result?.createConnection?.response?.message || 'Connection failed');
      }
    } catch (err) {
      console.error('Error creating connection:', err);
      alert('Something went wrong while sending the request.');
    }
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
        setUsers((users: any) =>
          users.map((u: any) => {
            if (u.id === addresseeId) {
              return {
                ...u,
                friend: type === 'friend' ? false : u.friend,
                follow: type === 'follow' ? false : u.follow,
              };
            }
            return u;
          })
        );
        alert(result.cancelConnectionRequest.message);
      } else {
        alert(result?.cancelConnectionRequest?.message || 'Cancel failed');
      }
    } catch (err) {
      console.error('Error canceling connection:', err);
      alert('Something went wrong while canceling the request.');
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-indigo-600 text-2xl font-semibold">
          MuMu
        </div>
      </div>
    );
  }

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
                {/* <button
                  onClick={() => handleConnect(user.id, ConnectionType.follow)}
                  className="ml-4 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md transition-all"
                >
                  
                  {user?.follow ? 'Cancel Follow' : 'Just Follow'}
                </button> */}
                <button
                  onClick={() => user?.friend ? handleDisconnect(user.id) : handleConnect(user.id)}
                  className="ml-4 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1.5 rounded-md transition-all"
                >
                  {user?.friend ? 'Cancel Connect' : 'Connect'}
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
