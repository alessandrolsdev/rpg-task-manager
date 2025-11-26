import { ObjectType, Field, Int, ID } from '@nestjs/graphql';

@ObjectType()
export class Task {
  /**
   * Identificador único da tarefa (UUID).
   */
  @Field(() => ID)
  id: string;

  /**
   * Título da tarefa.
   */
  @Field()
  title: string;

  /**
   * Dificuldade da tarefa (EASY, MEDIUM, HARD).
   */
  @Field()
  difficulty: string;

  /**
   * Quantidade de XP que o usuário receberá ao completar esta tarefa.
   */
  @Field(() => Int)
  xpReward: number;

  /**
   * Status de conclusão da tarefa.
   */
  @Field()
  isCompleted: boolean;

  /**
   * Categoria da tarefa.
   */
  @Field()
  category: string;
}