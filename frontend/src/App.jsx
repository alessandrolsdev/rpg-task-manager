import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';
import { Swords, CheckCircle2, Circle, Plus, Trash2, Loader2, Sparkles } from 'lucide-react';
import styles from './styles/RpgTheme.module.css';

// Definição das operações GraphQL para comunicação com a API

/**
 * Query para buscar todas as tarefas.
 * Retorna campos essenciais para exibição e cálculo de XP.
 */
const GET_TASKS = gql`
  query GetTasks {
    tasks {
      id
      title
      difficulty
      xpReward
      isCompleted
      category
    }
  }
`;

/**
 * Mutation para criar uma nova tarefa.
 * Recebe um input com título, dificuldade e categoria.
 */
const CREATE_TASK = gql`
  mutation CreateTask($input: CreateTaskInput!) {
    createTask(createTaskInput: $input) {
      id
      title
      xpReward
    }
  }
`;

/**
 * Mutation para alternar o status de uma tarefa.
 * Retorna o novo status para atualização otimista da UI.
 */
const TOGGLE_TASK = gql`
  mutation ToggleTask($id: String!) {
    toggleTask(id: $id) {
      id
      isCompleted
    }
  }
`;

// Componente Principal

/**
 * Componente principal da aplicação.
 * Gerencia o estado local do formulário e integra com o Apollo Client para dados remotos.
 * Também calcula o nível do usuário baseado no XP das tarefas completadas.
 */
function App() {
  // Estado local para o formulário
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('EASY');
  const [category, setCategory] = useState('WORK');

  // Hooks do Apollo Client para buscar e manipular dados
  const { loading, error, data } = useQuery(GET_TASKS);

  const [createTask, { loading: creating }] = useMutation(CREATE_TASK, {
    refetchQueries: [GET_TASKS], // Atualiza a lista após criar para refletir a nova tarefa
    onCompleted: () => setTitle('') // Limpa o input após sucesso
  });

  const [toggleTask] = useMutation(TOGGLE_TASK, {
    refetchQueries: [GET_TASKS] // Atualiza a lista após completar para recalcular XP
  });

  /**
   * Handler para criação de nova tarefa.
   * Previne o comportamento padrão do form e chama a mutation.
   */
  const handleCreate = (e) => {
    e.preventDefault();
    if (!title) return;

    createTask({
      variables: {
        input: { title, difficulty, category }
      }
    });
  };

  /**
   * Handler para alternar o status da tarefa.
   * @param {string} id - ID da tarefa a ser alternada.
   */
  const handleToggle = (id) => {
    toggleTask({ variables: { id } });
  };

  // Cálculo de XP Total (Baseado nas tarefas completas do banco)
  // Soma o xpReward de todas as tarefas onde isCompleted é true
  const totalXp = data?.tasks
    ?.filter(t => t.isCompleted)
    .reduce((acc, curr) => acc + curr.xpReward, 0) || 0;

  // Lógica de Gamificação: Cálculo de nível baseado no XP acumulado
  // Regra atual: 1 nível a cada 300 XP
  const level = Math.floor(totalXp / 300) + 1;
  const xpForNextLevel = 300;
  const currentLevelXp = totalXp % xpForNextLevel;
  const progressPercent = (currentLevelXp / xpForNextLevel) * 100;

  if (loading) return <div className={styles.rpgContainer}>Carregando grimório...</div>;
  if (error) return <div className={styles.rpgContainer}>Erro de conexão: {error.message}</div>;

  return (
    <div className={styles.rpgContainer}>

      {/* Seção de Cabeçalho: Exibe nível, XP e barra de progresso */}
      <div className={styles.glassCard}>
        <div className={styles.headerStats}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <div className={styles.levelBadge}>
              <Swords size={28} color="#fff" />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.2rem', color: 'white' }}>Aventureiro Fullstack</h1>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Nível {level}</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '1.2rem', color: '#a855f7', fontWeight: 'bold' }}>{totalXp} XP</span>
            <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Próximo nível em {xpForNextLevel - currentLevelXp} XP</div>
          </div>
        </div>

        <div className={styles.xpBarContainer}>
          <div className={styles.xpBarFill} style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      {/* Formulário de Criação de Tarefa */}
      <form onSubmit={handleCreate} className={styles.glassCard} style={{ display: 'flex', gap: '10px', padding: '15px' }}>
        <input
          type="text"
          placeholder="Nova missão..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{
            flex: 1,
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid #334155',
            color: 'white',
            padding: '10px',
            borderRadius: '8px'
          }}
        />

        <select
          value={difficulty}
          onChange={e => setDifficulty(e.target.value)}
          style={{ background: '#1e293b', color: 'white', border: '1px solid #334155', borderRadius: '8px', padding: '0 10px' }}
        >
          <option value="EASY">Easy</option>
          <option value="MEDIUM">Medium</option>
          <option value="HARD">Hard</option>
        </select>

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ background: '#1e293b', color: 'white', border: '1px solid #334155', borderRadius: '8px', padding: '0 10px' }}
        >
          <option value="WORK">Work</option>
          <option value="HEALTH">Health</option>
          <option value="FOCUS">Focus</option>
        </select>

        <button
          type="submit"
          disabled={creating}
          style={{
            background: '#9333ea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            width: '50px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {creating ? <Loader2 className="animate-spin" size={20} /> : <Plus size={24} />}
        </button>
      </form>

      {/* Lista de Tarefas */}
      <div className={styles.glassCard}>
        <h2 style={{ marginBottom: '20px', fontSize: '1.1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', color: 'white' }}>
          Missões Ativas
        </h2>

        <ul className={styles.taskList}>
          {data.tasks.length === 0 && <p style={{ textAlign: 'center', color: '#64748b' }}>Nenhuma missão encontrada.</p>}

          {data.tasks.map((task) => (
            <li key={task.id} className={styles.taskItem} style={{ opacity: task.isCompleted ? 0.5 : 1 }}>
              <div
                onClick={() => handleToggle(task.id)}
                style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              >
                {task.isCompleted ?
                  <CheckCircle2 color="#10b981" size={24} /> :
                  <Circle color="#475569" size={24} />
                }
              </div>

              <div className={styles.taskContent}>
                <div className={styles.taskTitle} style={{ color: 'white', textDecoration: task.isCompleted ? 'line-through' : 'none' }}>
                  {task.title}
                </div>
                <div className={styles.taskMeta}>
                  <span className={`${styles.badge} ${styles[task.difficulty.toLowerCase()]}`}>
                    {task.difficulty}
                  </span>
                  <span style={{ fontSize: '0.7rem', background: '#334155', padding: '2px 6px', borderRadius: '4px' }}>
                    {task.category}
                  </span>
                  <span style={{ color: '#a855f7', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={10} /> +{task.xpReward} XP
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;