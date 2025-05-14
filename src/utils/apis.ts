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
