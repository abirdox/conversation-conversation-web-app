import React, { useEffect, useState } from 'react';
import { useLazyQuery, gql } from '@apollo/client';
import { PlatformUser } from '../requests/RequestsFeature';

const FIND_ALL_CONNECTIONS = gql`
  query FindAllConnections {
    findAllConnections {
      data {
        connectionId
        connectionType
        connectionStatus
        connectedUser {
          id
          displayName
          profilePicture
          bio
        }
      }
      response {
        isOk
        message
      }
    }
  }
`;

interface Contact {
  id: string;
  displayName: string;
  profilePicture?: string;
  bio?: string;
  connectionId: string;
}

interface ContactListFeatureProps {
  onOpenConversation: () => void;
  currentChatId: string;
  setCurrentChatId: React.Dispatch<React.SetStateAction<string>>;
  setCurrentChatProfile: React.Dispatch<React.SetStateAction<PlatformUser | undefined>>
}

const ContactListFeature: React.FC<ContactListFeatureProps> = ({
  onOpenConversation,
  currentChatId = '',
  setCurrentChatId = () => { },
  setCurrentChatProfile
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [contactList, setContactList] = useState<Contact[]>([]);

  const [getConnections, { data, loading, error }] = useLazyQuery(FIND_ALL_CONNECTIONS, {
    fetchPolicy: 'no-cache',
    onCompleted: (res) => {
      const connectionData = res?.findAllConnections?.data || [];
      const contacts: Contact[] = connectionData.map((conn: any) => ({
        id: conn.connectedUser.id,
        displayName: conn.connectedUser.displayName,
        profilePicture: conn.connectedUser.profilePicture,
        bio: conn.connectedUser.bio,
        connectionId: conn.connectionId,
      }));
      setContactList(contacts);
    },
  });

  useEffect(() => {
    const authToken = localStorage.getItem('token');
    if (authToken) {
      getConnections({
        context: {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        },
      });
    }
  }, []);

  const handleContactClick = (id: string) => {
    setCurrentChatId(id);
    console.log('Clicked contact:', id);
    onOpenConversation();
  };

  const handleDisconnect = (id: string) => {
    console.log('Disconnected:', id);
    // Handle disconnect logic here
  };

  console.log(contactList)

  const filteredContacts = contactList.filter(
    (contact) =>
      contact.displayName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Search Bar */}
      <div className="px-4 py-3 border-b dark:border-gray-700 bg-white dark:bg-gray-900 sticky top-0 z-10">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Contact List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            Loading contacts...
          </div>
        ) : error ? (
          <div className="p-6 text-center text-red-500">
            Failed to load contacts
          </div>
        ) : filteredContacts.length > 0 ? (
          <ul>
            {filteredContacts.map((contact) => (
              <li
                key={contact.id}
                className={`flex items-center justify-between px-4 py-3 cursor-pointer transition ${currentChatId === contact.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                  }`}
                onClick={() => {
                  handleContactClick(contact.connectionId);
                  setCurrentChatProfile(contact)
                }}
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={contact.profilePicture || '/default-avatar.png'}
                    alt={contact.displayName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                      {contact.displayName}
                    </p>
                    {contact.bio && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-xs">
                        {contact.bio}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDisconnect(contact.connectionId);
                  }}
                  className="text-sm px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Disconnect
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

export default ContactListFeature;
