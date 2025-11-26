import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { TasksService } from './tasks.service';
import { TasksResolver } from './tasks.resolver';
import { XpProcessor } from './xp.processor'; // Importe o Worker

@Module({
  imports: [
    // Registra a fila específica para este módulo
    BullModule.registerQueue({
      name: 'xp-queue',
    }),
  ],
  providers: [TasksResolver, TasksService, XpProcessor],
})
export class TasksModule {}