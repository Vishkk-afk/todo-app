import { getTarefas } from '@/lib/tarefas'
import ListaTarefas from '@/components/ListaTarefas'
import NovaTarefa from '@/components/NovaTarefa'
import { revalidatePath } from 'next/cache'
import { adicionarTarefa } from '@/lib/tarefas'

export default async function Home() {
  const tarefas = await getTarefas()

  async function handleAdicionarTarefa(titulo: string) {
    'use server'
    await adicionarTarefa(titulo)
    revalidatePath('/')
  }

  return (
    <main>
      <h1>Lista de Tarefas</h1>
      <NovaTarefa 
        onAdicionar={async (titulo) => {
          'use server'
          await handleAdicionarTarefa(titulo)
        }} 
      />
      <ListaTarefas tarefasIniciais={tarefas} />
    </main>
  )
}