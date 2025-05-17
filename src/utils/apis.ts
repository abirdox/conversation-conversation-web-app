// src/graphql/queries/findPlatformUserById.ts
import { gql } from '@apollo/client';

export const REAUTH_MUTATION = gql`
  mutation ReAuth {
    reAuth {
      accessToken
      refreshToken
    }
  }
`;

// export async function triggerReAuthManually(refreshToken: string) {
//   const { data } = await authClient.mutate({
//     mutation: REAUTH_MUTATION,
//     variables: { refreshToken },
//   });

//   return data.reAuth;
// }

export const FIND_PLATFORM_USER_BY_ID = gql`
  query FindPlatformUserById($id: ID!) {
    findPlatformUserById(id: $id) {
      response {
        isOk
        message
        messageBn
      }
      data {
        id
        displayName
        bio
        profilePicture
        isDeleted
        createdAt
        updatedAt
        deletedAt
      }
    }
  }
`;

export const CREATE_PLATFORM_USER_BY_ID = gql`
  mutation CreatePlatformUserById($input: CreatePlatformUserByIdInput!) {
    createPlatformUserById(createPlatformUserByIdInput: $input) {
      response {
        isOk
        message
        messageBn
      }
      data {
        id
      }
    }
  }
`;

export const UPDATE_PLATFORM_USER = gql`
  mutation UpdatePlatformUser($input: UpdatePlatformUserInput!) {
    updatePlatformUser(updatePlatformUserInput: $input) {
      data {
        bio
        createdAt
        deletedAt
        displayName
        id
        isDeleted
        profilePicture
        updatedAt
      }
      response {
        isOk
        message
        messageBn
      }
    }
  }
`;

export const FIND_NEW_PLATFORM_USER_BY_DISPLAY_NAME = gql`
  query FindNewPlatformUserByDisplayName($displayName: String!) {
    findNewPlatformUserByDisplayName(displayName: $displayName) {
      data {
        id
        displayName
        profilePicture
        bio
        createdAt
        updatedAt
      }
      response {
        isOk
        message
        messageBn
      }
    }
  }
`;

export const CREATE_CONNECTION = gql`
  mutation CreateConnection($createConnectionInput: CreateConnectionInput!) {
    createConnection(createConnectionInput: $createConnectionInput) {
      data {
        id
        requester {
          id
          displayName
        }
        addressee {
          id
          displayName
        }
        type
        status
      }
      response {
        isOk
        message
      }
    }
  }
`;

export const FIND_CONNECTIONS_QUERY = gql`
  query FindConnectionsByStatusAndConnectionType($input: SearchConnectionInput!) {
    findConnectionsByStatusAndConnectionType(searchConnectionInput: $input) {
      response {
        isOk
        message
      }
      data {
        id
        displayName
        profilePicture
        bio
      }
    }
  }
`;

export const CANCEL_CONNECTION_REQUEST = gql`
  mutation CancelConnectionRequest($cancelConnectionRequestInput: CancelConnectionRequestInput!) {
    cancelConnectionRequest(cancelConnectionRequestInput: $cancelConnectionRequestInput) {
      isOk
      message
    }
  }
`;

export const UPDATE_CONNECTION_REQUEST = gql`
  mutation UpdateConnectionRequest($updateConnectionRequestInput: UpdateConnectionRequestInput!) {
    updateConnectionRequest(updateConnectionRequestInput: $updateConnectionRequestInput) {
      isOk
      message
    }
  }
`;


// export const FIND_ALL_CONNECTIONS_QUERY = gql`
//   query FindAllConnections {
//     findAllConnections {
//       data {
//         id
//         displayName
//         profilePicture
//         bio
//       }
//       response {
//         isOk
//         message
//       }
//     }
//   }
// `;


export const FIND_ALL_CONNECTIONS = gql`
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
        }
      }
      response {
        isOk
        message
      }
    }
  }
`;


export const CREATE_MESSAGE = gql`
  mutation CreateMessage($createMessageInput: CreateMessageInput!) {
    createMessage(createMessageInput: $createMessageInput) {
      data {
        id
        senderId
        receiverId
        groupId
        connectionId
        isGroup
        content
        messageType
        mediaUrl
        isDeleted
        deletedAt
        createdAt
        updatedAt
      }
      response {
        message
        messageBn
        isOk
      }
    }
  }
`;

export const FIND_ALL_MESSAGES_BY_CONNECTION_ID = gql`
  query FindAllMessagesByConnectionId($connectionId: String!) {
    findAllMessagesByConnectionId(connectionId: $connectionId) {
      data {
        id
        senderId
        receiverId
        connectionId
        groupId
        isGroup
        content
        messageType
        mediaUrl
        isDeleted
        deletedAt
        createdAt
        updatedAt
      }
      response {
        message
        messageBn
        isOk
      }
    }
  }
`;

export const GET_CHAT_LIST_MESSAGES = gql`
  query GetChatListMessages {
    getChatListMessages {
      data {
        id
        senderId
        receiverId
        connectionId
        groupId
        isGroup
        content
        messageType
        mediaUrl
        isDeleted
        deletedAt
        createdAt
        updatedAt
        profile {
          id
          displayName
          profilePicture
          bio
        }
      }
      response {
        isOk
        message
        messageBn
      }
    }
  }
`;
