import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { CreateTaskInput } from './dto/create-task.input';

@Resolver(() => Task)
export class TasksResolver {
  constructor(private readonly tasksService: TasksService) { }

  /**
   * Mutation para criar uma nova tarefa.
   * 
   * @param createTaskInput - Objeto de entrada com os dados da tarefa.
   * @returns A tarefa criada.
   */
  @Mutation(() => Task)
  createTask(@Args('createTaskInput') createTaskInput: CreateTaskInput) {
    return this.tasksService.create(createTaskInput);
  }

  /**
   * Mutation para alternar o status de uma tarefa (completar/desfazer).
   * Útil para marcar tarefas como feitas na interface.
   * 
   * @param id - ID da tarefa.
   * @returns A tarefa com o status atualizado.
   */
  @Mutation(() => Task)
  toggleTask(@Args('id') id: string) {
    return this.tasksService.toggleComplete(id);
  }

  /**
   * Query para listar todas as tarefas existentes.
   * 
   * @returns Lista de tarefas.
   */
  @Query(() => [Task], { name: 'tasks' })
  findAll() {
    return this.tasksService.findAll();
  }
}