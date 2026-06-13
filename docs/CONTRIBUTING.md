# 🤝 Guia de Contribuição - Hands & Head

## Como Contribuir

Agradecemos sua contribuição! Este projeto segue o código de conduta [Contributor Covenant](https://www.contributor-covenant.org/).

## Fluxo de Trabalho

### 1. Fork o Repositório

```bash
# Fork no GitHub, depois clone localmente
git clone https://github.com/SEU_USUARIO/new-head-hands.git
cd new-head-hands/frontend
```

### 2. Crie uma Branch

```bash
# Para features
git checkout -b feature/nova-funcionalidade

# Para correções
git checkout -b fix/correcao-bug

# Para documentação
git checkout -b docs/melhoria-docs
```

### 3. Faça suas Alterações

- Escreva código limpo e bem documentado
- Siga os padrões do projeto
- Adicione testes quando aplicável
- Mantenha commits atômicos e descritivos

### 4. Commit

```bash
git add .
git commit -m "feat: adiciona nova funcionalidade X"
```

#### Tipos de Commit

| Tipo | Descrição |
|------|-----------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Alterações em documentação |
| `style` | Formatação, linting (sem mudança de código) |
| `refactor` | Refatoração de código |
| `test` | Adição ou correção de testes |
| `chore` | Tarefas de manutenção |

### 5. Push e Pull Request

```bash
git push origin feature/nova-funcionalidade
```

No GitHub, abra um Pull Request com:

- **Título claro**: `feat: adiciona suporte para múltiplos idiomas`
- **Descrição**: Explique o que, por quê e como
- **Screenshot**: Para mudanças visuais
- **Referência**: Link para issues relacionados

## Padrões de Código

### TypeScript

```typescript
// ✅ Bom
interface UserProps {
  id: string;
  name: string;
  email: string;
}

export const UserCard: FC<UserProps> = ({ id, name, email }) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
};

// ❌ Evite
const UserCard = (props: any) => {
  return <div>{props.name}</div>;
};
```

### Commits Semânticos

```
feat(auth): adiciona login com GitHub
fix(ui): corrige espaçamento no header
docs(readme): atualiza instruções de instalação
refactor(api): simplifica serviço de usuário
```

## Reporting Bugs

Abra uma issue com:

1. **Título descritivo**: `[Bug] Descrição curta do problema`
2. **Passos para reproduzir**: Lista numerada
3. **Comportamento esperado**: O que deveria acontecer
4. **Comportamento atual**: O que acontece
5. **Ambiente**: SO, navegador, versão
6. **Screenshots**: Quando aplicável

## Solicitações de Funcionalidades

1. Verifique se já existe uma issue similar
2. Use o template de feature request
3. Descreva o caso de uso
4. Discuta a implementação proposta

## Dicas

- Mantenha PRs pequenos e focados
- Responda a feedbacks de revisão
- Mantenha seu fork atualizado com a branch principal
- Seja respeitoso e construtivo nas discussões

## Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a licença MIT do projeto.
