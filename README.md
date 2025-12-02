# Plataforma de Estudos - Frontend

Oi! Esse é um projeto que desenvolvi com o objetivo de criar uma **Plataforma Educacional** com interface premium e código moderno. A ideia principal aqui não foi apenas "fazer funcionar", mas sim construir uma arquitetura escalável e uma experiência de uso fluida, como se fosse um produto real pronto para o mercado.

Foquei bastante na qualidade da interface (UI) e na experiência do usuário (UX), utilizando um tema escuro (dark mode) sofisticado e responsividade total.

## Minhas escolhas técnicas

Para colocar esse projeto de pé, escolhi uma stack que considero ideal para aplicações React modernas, priorizando performance e produtividade:

*   **React 19 + Vite**: A base de tudo. Escolhi o Vite pela velocidade absurda de build e hot-reload.
*   **TypeScript**: Indispensável. Mantém o código seguro, documentado por si só e evita aqueles erros bobos em tempo de execução.
*   **Tailwind CSS (v3.4)**: Minha ferramenta preferida para estilização. Permite criar interfaces complexas sem sair do HTML e mantém o design system consistente.
*   **Componentização (shadcn/ui + Radix)**: Não reinventei a roda em componentes complexos como *Tooltips* ou *Dialogs*, usei Radix como base para garantir acessibilidade, mas estilizei tudo com Tailwind para ter a identidade do projeto.

## O que eu implementei

O projeto conta com várias funcionalidades de interface funcionando:

*   **Dashboard Interativo**: Criei painéis com gráficos de progresso e resumos de atividades.
*   **Busca e Filtros**: A página "Explorar" tem um sistema de busca real (com debounce para performance) e filtros por categoria e nível.
*   **Gerenciamento de Estado**: Usei Hooks customizados para lidar com lógicas repetitivas. Por exemplo, criei o `useArmazenamentoLocal` para persistir dados e o `useFormulario` para lidar com inputs.
*   **Design Responsivo**: A barra lateral se adapta, o menu vira um "hambúrguer" no mobile e os grids se ajustam automaticamente.

## Organização do Código

Tentei manter a estrutura de pastas a mais limpa e intuitiva possível. Quem abrir o código vai encontrar isso:

```plaintext
src/
├── assets/          # Imagens estáticas (logos, avatares)
├── componentes/     # O coração da UI. Separei em pastas por contexto:
│   ├── ui/          # Componentes base (Botão, Input, Card)
│   ├── layout/      # Estrutura macro (Sidebar, Header)
│   └── cursos/      # Componentes específicos de negócio
├── hooks/           # Lógica extraída para reutilização
├── dados/           # Mocks (dados fictícios) para simular o backend
├── paginas/         # As telas montadas
└── lib/             # Utilitários e helpers
```

## Como rodar

É bem direto. Tendo o Node.js instalado, basta clonar ou baixar este projeto e rodar no terminal:

1.  `npm install` (para baixar as dependências)
2.  `npm run dev` (para iniciar o servidor local)

O projeto vai abrir no seu navegador (geralmente na porta 5173).

---

### Autoria

Desenvolvido por **Francisco Gabriel dos Santos Carvalho Lopes**.
*Focado em criar interfaces de alta fidelidade e código limpo.*
