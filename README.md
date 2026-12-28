# ⚔️ RPG Task Manager

> **Transforme a sua produtividade numa aventura épica.**

[![React](https://img.shields.io/badge/React-18-blue?logo=react&style=for-the-badge)](https://reactjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&style=for-the-badge&logoColor=white)](https://nestjs.com/)
[![GraphQL](https://img.shields.io/badge/GraphQL-E10098?logo=graphql&style=for-the-badge&logoColor=white)](https://graphql.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?logo=postgresql&style=for-the-badge&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?logo=redis&style=for-the-badge&logoColor=white)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&style=for-the-badge&logoColor=white)](https://www.docker.com/)

---

## 📖 Sobre o Projeto

O **RPG Task Manager** é uma aplicação Fullstack que combina a gestão de tarefas com elementos de gamificação. Construído sobre uma arquitetura orientada a eventos, este projeto não só ajuda a organizar o dia a dia, mas recompensa o utilizador com XP e níveis, processando conquistas em segundo plano para máxima performance.

## 📸 Preview

<p align="center">
  <img src="./assets/preview.png" alt="RPG Task Manager Interface" width="100%" style="border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
</p>

---

## 🏗️ Arquitetura do Sistema

Este projeto foi desenhado para demonstrar competências avançadas em Engenharia de Software, utilizando o padrão **MVC** no backend e uma abordagem **Event-Driven** para gamificação.

```mermaid
graph TD
    User((Utilizador)) -->|Interação| Front[React + Vite]
    Front -->|Mutation GraphQL| API[NestJS API Gateway]
    API -->|Persistência| DB[(PostgreSQL)]
    API -.->|Evento Assíncrono| Queue[Redis Queue]
    Queue -->|Processamento de XP| Worker[Background Worker]
    Worker -->|Update Level| DB
    
    style User fill:#f9f,stroke:#333,stroke-width:2px
    style Queue fill:#ff9,stroke:#f66,stroke-width:2px,stroke-dasharray: 5, 5
```

### 💡 Destaques Técnicos

- **Event-Driven Architecture**: O cálculo de experiência e a subida de nível ocorrem de forma assíncrona usando **Redis** e **BullMQ**, garantindo que a interface nunca bloqueie.
- **GraphQL API**: Implementação *Code First* com **NestJS**, oferecendo uma API fortemente tipada e flexível, evitando *over-fetching*.
- **Optimistic UI**: O Frontend reflete mudanças instantaneamente enquanto o servidor processa os dados em background.
- **Containerização**: Todo o ambiente de dados (Postgres e Redis) é orquestrado via **Docker**.

---

## 🚀 Stack Tecnológica

| Camada | Tecnologias |
| :--- | :--- |
| **Frontend** | React 18, Vite, Apollo Client, CSS Modules (Glassmorphism), Lucide React |
| **Backend** | NestJS, GraphQL (Apollo Server), Prisma ORM, BullMQ |
| **Infraestrutura** | PostgreSQL, Redis, Docker |

---

## 🎮 Funcionalidades

- ✅ **Gestão de Tarefas**: Criar, completar e gerir missões diárias.
- 📈 **Sistema de Níveis**: Ganhe XP baseado na dificuldade da tarefa (*Easy, Medium, Hard*).
- 🔮 **Gamificação**: Barra de progresso visual, badges de nível e feedback imediato.
- ⚡ **Alta Performance**: Processamento de lógica de negócio em *background workers*.
- 🌑 **Dark Mode Nativo**: Interface imersiva estilo Cyberpunk/RPG.

---

## 🛠️ Instalação e Execução

Siga estes passos para rodar o projeto localmente em minutos.

### Pré-requisitos
- Node.js 20.19 ou superior
- Docker & Docker Compose

### 1. Clonar e Configurar Infraestrutura

```bash
# Clone o repositório
git clone https://github.com/alessandrolsdev/rpg-task-manager.git
cd rpg-task-manager

# Suba os containers (Postgres & Redis)
docker-compose up -d
```

### 2. Configurar Backend

```bash
cd backend

# Instalar dependências
npm install

# Apontar para o Postgres do docker-compose (porta 5433)
echo 'DATABASE_URL="postgresql://rpg_admin:rpg_password@localhost:5433/rpg_database"' > .env

# Aplicar as migrações do banco de dados
npx prisma migrate dev

# Iniciar servidor (Porta 3000)
npm run start:dev
```

### 3. Configurar Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar aplicação (Porta 5173)
npm run dev
```

> Acesse **http://localhost:5173** e comece a sua aventura! 🚀

---

## 🧪 Validando a Arquitetura (Filas)

Para validar o processamento em background com BullMQ:

1. Abra o terminal onde o Backend está a correr.
2. Na aplicação web, crie uma tarefa "Hard" e marque-a como completa.
3. Observe os logs no terminal do backend:

```plaintext
[Worker 🤖] Processando XP da tarefa: Aprender NestJS
[Worker 🤖] Adicionando +200 XP ao utilizador...
[Worker 🤖] Processamento concluído! Utilizador atualizado.
```

---

## 📝 Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para mais detalhes.

<p align="center">
  <sub>Feito com 💜 e muito código.</sub>
</p>