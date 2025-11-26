import { Injectable } from '@nestjs/common';
import { PrismaClient, Difficulty } from '@prisma/client';
import { CreateTaskInput } from './dto/create-task.input';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class TasksService {
  private prisma = new PrismaClient();

  /**
   * Construtor do TasksService.
   * Injeta a fila 'xp-queue' para processamento assíncrono de recompensas.
   * 
   * @param xpQueue - Instância da fila BullMQ para processamento de XP.
   */
  constructor(@InjectQueue('xp-queue') private xpQueue: Queue) { }

  /**
   * Cria uma nova tarefa no banco de dados.
   * Calcula a recompensa de XP baseada na dificuldade da tarefa.
   * 
   * @param createTaskInput - DTO contendo os dados da tarefa (título, dificuldade, categoria).
   * @returns A tarefa criada com o ID gerado e XP calculado.
   */
  create(createTaskInput: CreateTaskInput) {
    let xp = 50;
    const difficultyKey = createTaskInput.difficulty as keyof typeof Difficulty;

    // Regra de negócio: XP baseada na dificuldade
    if (difficultyKey === 'MEDIUM') xp = 100;
    if (difficultyKey === 'HARD') xp = 200;

    return this.prisma.task.create({
      data: {
        title: createTaskInput.title,
        difficulty: Difficulty[difficultyKey] || Difficulty.EASY,
        xpReward: xp,
        isCompleted: false,
        category: createTaskInput.category || 'WORK'
      },
    });
  }

  /**
   * Retorna todas as tarefas ordenadas pela data de criação (mais recentes primeiro).
   * 
   * @returns Lista de todas as tarefas.
   */
  findAll() {
    return this.prisma.task.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  /**
   * Alterna o status de conclusão de uma tarefa (Completa/Incompleta).
   * Se a tarefa for marcada como completa, envia um job para a fila de processamento de XP.
   * 
   * @param id - O ID da tarefa a ser atualizada.
   * @returns A tarefa atualizada.
   * @throws Error se a tarefa não for encontrada.
   */
  async toggleComplete(id: string) {
    // 1. Busca a tarefa atual para verificar existência e estado atual
    const task = await this.prisma.task.findUnique({ where: { id } });

    if (!task) throw new Error('Tarefa não encontrada');

    // 2. Inverte o status de isCompleted
    const updatedTask = await this.prisma.task.update({
      where: { id },
      data: { isCompleted: !task.isCompleted },
    });

    // 3. Se completou, manda pra fila de XP!
    // Isso desacopla o cálculo de nível da resposta da API, melhorando performance.
    if (updatedTask.isCompleted) {
      console.log('Enviando job para a fila...');
      await this.xpQueue.add('levelup-check', {
        taskId: task.id,
        taskTitle: task.title,
        xpReward: task.xpReward
      });
    }

    return updatedTask;
  }
}
