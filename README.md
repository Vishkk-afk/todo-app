# Todo App - Next.js 15 com Testes Unitários

Aplicação de lista de tarefas construída com Next.js 15 (App Router) e TypeScript, demonstrando testes unitários com Jest e Testing Library.

## Funcionalidades

- ✅ Listagem de tarefas
- ✅ Adição de novas tarefas com validação
- ✅ Contador de tarefas (total, concluídas e pendentes)
- ✅ Testes unitários completos

## Tecnologias Utilizadas

- **Next.js 15** com App Router
- **TypeScript**
- **Jest** e **Testing Library** para testes
- **React 19**

## Estrutura do Projeto

src/
├── app/
│ ├── layout.tsx
│ └── page.tsx # Server Component principal
├── components/
│ ├── ListaTarefas.tsx # Client Component para listagem
│ └── NovaTarefa.tsx # Client Component para formulário
├── hooks/
│ └── useContadorDeTarefas.ts # Hook personalizado
├── lib/
│ └── tarefas.ts # Simulação de API/banco de dados
└── tests/
├── NovaTarefa.test.tsx
├── useContadorDeTarefas.test.ts
└── page.test.tsx