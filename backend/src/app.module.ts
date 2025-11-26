import { Module } from '@nestjs/common';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { BullModule } from '@nestjs/bullmq'; // Import novo
import { join } from 'path';
import { TasksModule } from './tasks/tasks.module';

/**
 * Módulo raiz da aplicação.
 * Configura os módulos globais:
 * - BullModule: Gerenciamento de filas (Redis).
 * - GraphQLModule: API GraphQL com Apollo Driver.
 * - TasksModule: Módulo de funcionalidades de tarefas.
 */
@Module({
  imports: [
    // Conexão Global com o Redis
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
    }),
    TasksModule,
  ],
})
export class AppModule { }