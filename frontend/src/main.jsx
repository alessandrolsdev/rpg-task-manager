// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // CSS global básico (reset)
import { ApolloProvider } from '@apollo/client'
import { client } from './lib/apollo.js'

/**
 * Ponto de entrada da aplicação React.
 * Configura os provedores globais (Contextos) e renderiza o componente raiz.
 * 
 * - React.StrictMode: Ativa verificações adicionais e avisos no desenvolvimento.
 * - ApolloProvider: Fornece o cliente GraphQL para toda a árvore de componentes.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>,
)
