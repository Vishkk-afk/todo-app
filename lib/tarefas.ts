export interface Tarefa {
  id: number
  titulo: string
  concluida: boolean
}

let tarefas: Tarefa[] = [
  { id: 1, titulo: 'Estudar Next.js', concluida: false },
  { id: 2, titulo: 'Fazer exercícios', concluida: true },
  { id: 3, titulo: 'Revisar testes unitários', concluida: false },
]

let proximoId = 4

export async function getTarefas(): Promise<Tarefa[]> {
  return Promise.resolve([...tarefas])
}

export async function adicionarTarefa(titulo: string): Promise<Tarefa> {
  const novaTarefa: Tarefa = {
    id: proximoId++,
    titulo,
    concluida: false,
  }
  tarefas.push(novaTarefa)
  return Promise.resolve(novaTarefa)
}