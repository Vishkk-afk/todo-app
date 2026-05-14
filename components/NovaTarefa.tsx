'use client'

import { useState, FormEvent } from 'react'

interface NovaTarefaProps {
  onAdicionar: (titulo: string) => void
}

export default function NovaTarefa({ onAdicionar }: NovaTarefaProps) {
  const [titulo, setTitulo] = useState('')
  const [erro, setErro] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    if (!titulo.trim()) {
      setErro('O título da tarefa é obrigatório')
      return
    }

    if (titulo.trim().length < 3) {
      setErro('O título deve ter pelo menos 3 caracteres')
      return
    }

    onAdicionar(titulo.trim())
    setTitulo('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} data-testid="nova-tarefa-form">
      <div>
        <input
          type="text"
          value={titulo}
          onChange={(e) => {
            setTitulo(e.target.value)
            if (erro) setErro('')
          }}
          placeholder="Digite uma nova tarefa"
          data-testid="nova-tarefa-input"
          aria-label="Nova tarefa"
        />
        <button type="submit" data-testid="nova-tarefa-button">
          Adicionar
        </button>
      </div>
      {erro && (
        <p data-testid="nova-tarefa-erro" style={{ color: 'red' }}>
          {erro}
        </p>
      )}
    </form>
  )
}