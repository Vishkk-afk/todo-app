import { renderHook } from '@testing-library/react'
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas'
import { Tarefa } from '@/lib/tarefas'

describe('useContadorDeTarefas', () => {
  it('deve retornar contagem zero para lista vazia', () => {
    const tarefas: Tarefa[] = []
    const { result } = renderHook(() => useContadorDeTarefas(tarefas))
    
    expect(result.current).toEqual({
      total: 0,
      concluidas: 0,
      pendentes: 0,
    })
  })

  it('deve contar corretamente tarefas concluídas e pendentes', () => {
    const tarefas: Tarefa[] = [
      { id: 1, titulo: 'Tarefa 1', concluida: true },
      { id: 2, titulo: 'Tarefa 2', concluida: false },
      { id: 3, titulo: 'Tarefa 3', concluida: true },
      { id: 4, titulo: 'Tarefa 4', concluida: false },
      { id: 5, titulo: 'Tarefa 5', concluida: false },
    ]
    
    const { result } = renderHook(() => useContadorDeTarefas(tarefas))
    
    expect(result.current).toEqual({
      total: 5,
      concluidas: 2,
      pendentes: 3,
    })
  })

  it('deve lidar com todas as tarefas concluídas', () => {
    const tarefas: Tarefa[] = [
      { id: 1, titulo: 'Tarefa 1', concluida: true },
      { id: 2, titulo: 'Tarefa 2', concluida: true },
    ]
    
    const { result } = renderHook(() => useContadorDeTarefas(tarefas))
    
    expect(result.current).toEqual({
      total: 2,
      concluidas: 2,
      pendentes: 0,
    })
  })

  it('deve lidar com todas as tarefas pendentes', () => {
    const tarefas: Tarefa[] = [
      { id: 1, titulo: 'Tarefa 1', concluida: false },
      { id: 2, titulo: 'Tarefa 2', concluida: false },
      { id: 3, titulo: 'Tarefa 3', concluida: false },
    ]
    
    const { result } = renderHook(() => useContadorDeTarefas(tarefas))
    
    expect(result.current).toEqual({
      total: 3,
      concluidas: 0,
      pendentes: 3,
    })
  })

  it('deve atualizar quando as tarefas mudam', () => {
    const tarefasIniciais: Tarefa[] = [
      { id: 1, titulo: 'Tarefa 1', concluida: false },
    ]
    
    const { result, rerender } = renderHook(
      ({ tarefas }) => useContadorDeTarefas(tarefas),
      { initialProps: { tarefas: tarefasIniciais } }
    )
    
    expect(result.current.total).toBe(1)
    expect(result.current.pendentes).toBe(1)
    
    const novasTarefas: Tarefa[] = [
      { id: 1, titulo: 'Tarefa 1', concluida: true },
      { id: 2, titulo: 'Tarefa 2', concluida: false },
    ]
    
    rerender({ tarefas: novasTarefas })
    
    expect(result.current.total).toBe(2)
    expect(result.current.concluidas).toBe(1)
    expect(result.current.pendentes).toBe(1)
  })
})