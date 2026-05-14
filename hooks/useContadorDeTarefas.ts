'use client'

import { Tarefa } from '@/lib/tarefas'

export function useContadorDeTarefas(tarefas: Tarefa[]): {
  total: number
  concluidas: number
  pendentes: number
} {
  const total = tarefas.length
  const concluidas = tarefas.filter((t) => t.concluida).length
  const pendentes = total - concluidas

  return { total, concluidas, pendentes }
}