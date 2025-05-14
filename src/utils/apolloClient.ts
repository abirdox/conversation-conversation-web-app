import { ApolloClient, InMemoryCache, HttpLink, split } from '@apollo/client';
import { getMainDefinition } from '@apollo/client/utilities';
import { setContext } from '@apollo/client/link/context';



const baseLink = new HttpLink({ uri: import.meta.env.VITE_API_BASE });
const authLink = new HttpLink({ uri: import.meta.env.VITE_AUTH_API_BASE });

const dynamicAuthLink = setContext((operation, prevContext) => {
  const headers = (operation.context as Record<string, any>)?.headers || {};
  return {
    headers: {
      ...prevContext.headers,
      ...headers,
    },
  };
});

const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      Boolean(definition.name?.value?.startsWith('ReAuth'))
    );
  },
  dynamicAuthLink.concat(authLink),
  dynamicAuthLink.concat(baseLink)
);

export const unifiedClient = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
});
