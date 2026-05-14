'use client'

import { Tarefa } from '@/lib/tarefas'
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas'

interface ListaTarefasProps {
  tarefasIniciais: Tarefa[]
}

export default function ListaTarefas({ tarefasIniciais }: ListaTarefasProps) {
  const contador = useContadorDeTarefas(tarefasIniciais)

  return (
    <div data-testid="lista-tarefas">
      <div data-testid="contador-tarefas">
        <p>Total: {contador.total}</p>
        <p>Concluídas: {contador.concluidas}</p>
        <p>Pendentes: {contador.pendentes}</p>
      </div>
      
      <ul>
        {tarefasIniciais.map((tarefa) => (
          <li key={tarefa.id} data-testid={`tarefa-${tarefa.id}`}>
            <span style={{
              textDecoration: tarefa.concluida ? 'line-through' : 'none'
            }}>
              {tarefa.titulo}
            </span>
            {tarefa.concluida && <span> ✓</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}