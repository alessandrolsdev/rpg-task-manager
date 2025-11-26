import { ApolloClient, InMemoryCache } from '@apollo/client';

export const client = new ApolloClient({
  // Garanta que a porta 3000 é a mesma que o NestJS mostra ao iniciar
  uri: 'http://localhost:3000/graphql',
  cache: new InMemoryCache(),
});