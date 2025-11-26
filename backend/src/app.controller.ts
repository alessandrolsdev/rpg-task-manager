import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  /**
   * Rota raiz da aplicação.
   * Retorna uma mensagem de boas-vindas simples.
   * 
   * @returns String com a mensagem 'Hello World!'.
   */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
