import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NovaTarefa from '@/components/NovaTarefa'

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
  })

  it('deve mostrar erro quando o título estiver vazio', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />)
    
    await user.click(screen.getByTestId('nova-tarefa-button'))
    
    expect(screen.getByTestId('nova-tarefa-erro')).toHaveTextContent(
      'O título da tarefa é obrigatório'
    )
    expect(mockOnAdicionar).not.toHaveBeenCalled()
  })

  it('deve mostrar erro quando o título tiver menos de 3 caracteres', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />)
    
    await user.type(screen.getByTestId('nova-tarefa-input'), 'AB')
    await user.click(screen.getByTestId('nova-tarefa-button'))
    
    expect(screen.getByTestId('nova-tarefa-erro')).toHaveTextContent(
      'O título deve ter pelo menos 3 caracteres'
    )
    expect(mockOnAdicionar).not.toHaveBeenCalled()
  })

  it('deve chamar onAdicionar com título válido', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />)
    
    await user.type(screen.getByTestId('nova-tarefa-input'), 'Nova tarefa')
    await user.click(screen.getByTestId('nova-tarefa-button'))
    
    expect(mockOnAdicionar).toHaveBeenCalledWith('Nova tarefa')
    expect(screen.queryByTestId('nova-tarefa-erro')).not.toBeInTheDocument()
  })

  it('deve limpar o input após adicionar tarefa', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />)
    
    await user.type(screen.getByTestId('nova-tarefa-input'), 'Nova tarefa')
    await user.click(screen.getByTestId('nova-tarefa-button'))
    
    expect(screen.getByTestId('nova-tarefa-input')).toHaveValue('')
  })

  it('deve limpar o erro quando o usuário começa a digitar', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />)
    
    // Primeiro causa um erro
    await user.click(screen.getByTestId('nova-tarefa-button'))
    expect(screen.getByTestId('nova-tarefa-erro')).toBeInTheDocument()
    
    // Depois começa a digitar
    await user.type(screen.getByTestId('nova-tarefa-input'), 'T')
    expect(screen.queryByTestId('nova-tarefa-erro')).not.toBeInTheDocument()
  })
})