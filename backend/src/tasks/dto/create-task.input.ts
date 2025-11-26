import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateTaskInput {
  /**
   * Título descritivo da tarefa.
   */
  @Field()
  title: string;

  /**
   * Nível de dificuldade da tarefa.
   * Valores aceitos: 'EASY', 'MEDIUM', 'HARD'.
   * Afeta diretamente a quantidade de XP recompensada.
   */
  @Field()
  difficulty: string;

  /**
   * Categoria da tarefa para organização.
   * Ex: 'WORK', 'HEALTH', 'FOCUS'.
   */
  @Field()
  category: string;
}
