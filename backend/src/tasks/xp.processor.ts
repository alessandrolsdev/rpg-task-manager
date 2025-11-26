import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('xp-queue') // Nome da fila que ele vai escutar
export class XpProcessor extends WorkerHost {
  /**
   * Processa jobs da fila 'xp-queue'.
   * Responsável por calcular e atribuir XP ao usuário quando uma tarefa é completada.
   * 
   * @param job - O job contendo os dados da tarefa (taskId, taskTitle, xpReward).
   * @returns Promise vazia após o processamento.
   */
  async process(job: Job<any, any, string>): Promise<any> {

    // Simula um processamento pesado (cálculo de nível, validação, conquistas)
    console.log(`[Worker 🤖] Processando XP da tarefa: ${job.data.taskTitle}`);
    console.log(`[Worker 🤖] Adicionando +${job.data.xpReward} XP ao usuário...`);

    await new Promise(resolve => setTimeout(resolve, 2000)); // Delay artificial

    console.log(`[Worker 🤖] Processamento concluído! Usuário atualizado.`);
    return {};
  }
}