# 🛠️ Guia de Desenvolvimento - Hands & Head

## Pré-requisitos

- Node.js 18.x ou superior
- npm 9.x ou superior
- Git

## Configuração do Ambiente

```bash
# Clone o repositório
git clone https://github.com/faobackup2026/new-head-hands.git
cd new-head-hands

# Entre no diretório frontend
cd frontend

# Instale dependências
npm install
```

## Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Build para produção |
| `npm run preview` | Visualizar build de produção |
| `npm run lint` | Verifica linting do código |
| `npm run test` | Executa testes unitários |

## Estrutura do Código

```
frontend/src/
├── components/     # Componentes React reutilizáveis
├── hooks/          # Hooks personalizados do React
├── stores/         # Gerenciamento de estado (Zustand)
├── api/            # Serviços e chamadas de API
├── types/          # Definições TypeScript
├── assets/         # Recursos estáticos
│   └── branding/   # Logo e identidade visual
└── locales/        # Arquivos de tradução (i18n)
```

## Padrões de Código

### Componentes

```tsx
// Componente funcional com TypeScript
import { FC } from 'react';

interface Props {
  title: string;
  onAction: () => void;
}

export const MyComponent: FC<Props> = ({ title, onAction }) => {
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={onAction}>Ação</button>
    </div>
  );
};
```

### Hooks

```typescript
import { useState, useCallback } from 'react';

export const useCustomHook = (initialValue: string) => {
  const [value, setValue] = useState(initialValue);
  
  const update = useCallback((newValue: string) => {
    setValue(newValue);
  }, []);
  
  return { value, update };
};
```

## Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm test -- --watch

# Executar testes com coverage
npm test -- --coverage
```

## Build

```bash
# Build de desenvolvimento
npm run build

# Build com análise de bundle
npm run build -- --analyze
```

## Troubleshooting

### Problemas de Dependências

```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Problemas de Build

```bash
# Limpar cache do Vite
rm -rf node_modules/.vite
npm run build
```
