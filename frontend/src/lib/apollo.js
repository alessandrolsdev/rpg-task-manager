import { ApolloClient, InMemoryCache } from '@apollo/client';

/**
 * Configuração do cliente Apollo para conexão com o Backend GraphQL.
 * 
 * @property {string} uri - URL do endpoint GraphQL (deve corresponder à porta do NestJS).
 * @property {InMemoryCache} cache - Cache em memória para otimizar requisições.
 */
export const client = new ApolloClient({
  // Garanta que a porta 3000 é a mesma que o NestJS mostra ao iniciar
  uri: 'http://localhost:3000/graphql',
  cache: new InMemoryCache(),
});