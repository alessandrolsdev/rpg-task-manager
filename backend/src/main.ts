import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Função de bootstrap da aplicação NestJS.
 * Inicializa o servidor, configura CORS e define a porta de escuta.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  await app.listen(3000);
}
bootstrap();
