import { render, screen } from '@testing-library/react'
import ListaTarefas from '@/components/ListaTarefas'
import NovaTarefa from '@/components/NovaTarefa'
import { Tarefa } from '@/lib/tarefas'

// Como page.tsx é um Server Component, testamos os componentes individualmente
describe('Componentes da Página', () => {
  describe('ListaTarefas', () => {
    it('deve renderizar a lista de tarefas corretamente', () => {
      const tarefas: Tarefa[] = [
        { id: 1, titulo: 'Tarefa 1', concluida: false },
        { id: 2, titulo: 'Tarefa 2', concluida: true },
        { id: 3, titulo: 'Tarefa 3', concluida: false },
      ]

      render(<ListaTarefas tarefasIniciais={tarefas} />)
      
      // Verifica se as tarefas são renderizadas
      tarefas.forEach((tarefa) => {
        expect(screen.getByText(tarefa.titulo)).toBeInTheDocument()
      })
      
      // Verifica o contador
      const contador = screen.getByTestId('contador-tarefas')
      expect(contador).toBeInTheDocument()
      expect(contador).toHaveTextContent('Total: 3')
      expect(contador).toHaveTextContent('Concluídas: 1')
      expect(contador).toHaveTextContent('Pendentes: 2')
    })

    it('deve renderizar lista vazia', () => {
      render(<ListaTarefas tarefasIniciais={[]} />)
      
      const contador = screen.getByTestId('contador-tarefas')
      expect(contador).toHaveTextContent('Total: 0')
      expect(contador).toHaveTextContent('Concluídas: 0')
      expect(contador).toHaveTextContent('Pendentes: 0')
      
      // Lista deve estar vazia
      const lista = screen.getByTestId('lista-tarefas')
      const itens = lista.querySelectorAll('li')
      expect(itens).toHaveLength(0)
    })

    it('deve marcar tarefas concluídas com line-through', () => {
      const tarefas: Tarefa[] = [
        { id: 1, titulo: 'Tarefa concluída', concluida: true },
      ]

      render(<ListaTarefas tarefasIniciais={tarefas} />)
      
      const tarefaConcluida = screen.getByText('Tarefa concluída')
      expect(tarefaConcluida).toHaveStyle('text-decoration: line-through')
    })

    it('não deve marcar tarefas pendentes com line-through', () => {
      const tarefas: Tarefa[] = [
        { id: 1, titulo: 'Tarefa pendente', concluida: false },
      ]

      render(<ListaTarefas tarefasIniciais={tarefas} />)
      
      const tarefaPendente = screen.getByText('Tarefa pendente')
      expect(tarefaPendente).not.toHaveStyle('text-decoration: line-through')
    })
  })

  describe('NovaTarefa', () => {
    const mockOnAdicionar = jest.fn()

    beforeEach(() => {
      mockOnAdicionar.mockClear()
    })

    it('deve renderizar o formulário corretamente', () => {
      render(<NovaTarefa onAdicionar={mockOnAdicionar} />)
      
      expect(screen.getByTestId('nova-tarefa-form')).toBeInTheDocument()
      expect(screen.getByTestId('nova-tarefa-input')).toBeInTheDocument()
      expect(screen.getByTestId('nova-tarefa-button')).toBeInTheDocument()
      expect(screen.getByPlaceholderText('Digite uma nova tarefa')).toBeInTheDocument()
    })

    it('deve ter o botão de adicionar', () => {
      render(<NovaTarefa onAdicionar={mockOnAdicionar} />)
      
      const button = screen.getByTestId('nova-tarefa-button')
      expect(button).toHaveTextContent('Adicionar')
      expect(button).toBeEnabled()
    })
  })
})