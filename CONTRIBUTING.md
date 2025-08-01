# Contribuindo para o ACS Mobile

Obrigado por considerar contribuir para o ACS Mobile! Este documento fornece diretrizes para contribuições efetivas.

## 📋 Código de Conduta

Ao participar deste projeto, você concorda em seguir nosso [Código de Conduta](CODE_OF_CONDUCT.md).

## 🚀 Como Contribuir

### 1. Fork e Clone

```bash
# Fork o repositório no GitHub
# Clone seu fork
git clone https://github.com/SEU-USUARIO/acs-mobile.git
cd acs-mobile

# Adicione o repositório original como upstream
git remote add upstream https://github.com/saude-gov-br/acs-mobile.git
```

### 2. Configuração do Ambiente

```bash
# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env

# Execute os testes para verificar a configuração
npm test
```

### 3. Criando uma Branch

```bash
# Mantenha main atualizada
git checkout main
git pull upstream main

# Crie uma nova branch para sua contribuição
git checkout -b feature/nome-da-funcionalidade
# ou
git checkout -b fix/nome-do-bug
```

### 4. Fazendo Mudanças

- ✅ Escreva código limpo e bem documentado
- ✅ Siga os padrões de código estabelecidos
- ✅ Adicione testes para novas funcionalidades
- ✅ Mantenha os testes existentes passando
- ✅ Atualize a documentação quando necessário

### 5. Commit das Mudanças

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Exemplos de commits
git commit -m "feat: adiciona busca por nome do cidadão"
git commit -m "fix: corrige sincronização offline"
git commit -m "docs: atualiza README com novas instruções"
git commit -m "test: adiciona testes para módulo de relatórios"
```

Tipos de commit:
- `feat`: nova funcionalidade
- `fix`: correção de bug
- `docs`: documentação
- `style`: formatação, ponto e vírgula, etc
- `refactor`: refatoração de código
- `test`: adição ou correção de testes
- `chore`: mudanças de ferramentas, configs, etc

### 6. Enviando um Pull Request

```bash
# Push da sua branch
git push origin feature/nome-da-funcionalidade

# Crie um Pull Request no GitHub
```

## 📝 Padrões de Desenvolvimento

### Estrutura de Código

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.test.tsx
│   │   └── index.ts
├── screens/            # Telas da aplicação
├── services/           # Lógica de negócio
├── store/              # Redux store
├── types/              # Tipos TypeScript
├── utils/              # Utilitários
└── __tests__/          # Testes globais
```

### Padrões de Nomenclatura

- **Componentes**: PascalCase (`UserProfile.tsx`)
- **Arquivos**: camelCase (`userService.ts`)
- **Pastas**: camelCase ou kebab-case (`userProfile/` ou `user-profile/`)
- **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Funções**: camelCase (`getUserData()`)

### TypeScript

```typescript
// ✅ Bom - tipos explícitos
interface User {
  id: string;
  name: string;
  cpf: string;
}

const getUser = async (id: string): Promise<User> => {
  // implementação
}

// ❌ Evitar - tipos implícitos
const getUser = async (id) => {
  // implementação
}
```

### Componentes React

```tsx
// ✅ Componente funcional com TypeScript
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  title, 
  onPress, 
  variant = 'primary' 
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
};
```

### Testes

```typescript
// ✅ Teste bem estruturado
describe('UserService', () => {
  describe('getUserById', () => {
    it('should return user data when id exists', async () => {
      // Arrange
      const userId = '123';
      const expectedUser = { id: '123', name: 'João' };
      
      // Act
      const result = await getUserById(userId);
      
      // Assert
      expect(result).toEqual(expectedUser);
    });

    it('should throw error when user not found', async () => {
      // Arrange
      const invalidId = 'invalid';
      
      // Act & Assert
      await expect(getUserById(invalidId)).rejects.toThrow('User not found');
    });
  });
});
```

## 🧪 Executando Testes

```bash
# Todos os testes
npm test

# Testes em modo watch
npm run test:watch

# Coverage
npm run test:coverage

# Testes E2E
npm run test:e2e

# Linting
npm run lint

# Formatação
npm run format
```

## 📱 Testando em Dispositivos

### Android
```bash
# Conecte um dispositivo ou inicie um emulador
npm run android

# Para build de release
npm run android -- --variant=release
```

### Testes Offline
1. Abra o app
2. Desative WiFi e dados móveis
3. Teste todas as funcionalidades core
4. Reative a conexão e teste sincronização

## 📋 Checklist para PRs

### Antes de Abrir o PR
- [ ] Código segue os padrões estabelecidos
- [ ] Testes adicionados/atualizados
- [ ] Documentação atualizada
- [ ] Builds locais passando
- [ ] Testado em dispositivo real
- [ ] Branch atualizada com main

### No PR
- [ ] Título descritivo
- [ ] Descrição detalhada das mudanças
- [ ] Screenshots/GIFs se aplicável
- [ ] Issues relacionadas linkadas
- [ ] Labels apropriadas

### Durante Review
- [ ] Responder comentários construtivamente
- [ ] Fazer mudanças solicitadas
- [ ] Manter discussão focada no código
- [ ] Agradecer feedback recebido

## 🐛 Reportando Bugs

### Informações Necessárias
- Versão do app
- Modelo do dispositivo e OS
- Passos para reproduzir
- Comportamento esperado vs atual
- Screenshots/logs se possível

### Template
Use o template de bug report disponível ao criar uma issue.

## ✨ Sugerindo Funcionalidades

### Antes de Sugerir
- Verifique se já não existe uma issue similar
- Considere se alinha com os objetivos do projeto
- Pense na implementação e viabilidade

### Informações Úteis
- Problema que resolve
- Solução proposta
- Usuários beneficiados
- Alternativas consideradas

## 📚 Recursos Úteis

### Documentação
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Testing Library](https://testing-library.com/docs/react-native-testing-library/intro/)

### Ferramentas
- [Flipper](https://fbflipper.com/) - Debug
- [Reactotron](https://github.com/infinitered/reactotron) - State inspection
- [VS Code Extensions](https://marketplace.visualstudio.com/items?itemName=ms-vscode.vscode-react-native)

## 🆘 Precisa de Ajuda?

### Canais de Comunicação
- **GitHub Issues**: Para bugs e funcionalidades
- **GitHub Discussions**: Para perguntas gerais
- **Slack**: #acs-mobile-dev (para contribuidores)
- **Email**: dev-acs@saude.gov.br

### Mentoria
- Contribuidores novos são bem-vindos!
- Oferecemos mentoria para primeiras contribuições
- Procure issues com label "good first issue"

## 🏆 Reconhecimento

Contribuidores são reconhecidos:
- Lista de contribuidores no README
- Mentions em releases
- Programa de reconhecimento interno (para funcionários públicos)

## 📄 Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a mesma licença do projeto (MIT License).

---

Obrigado por ajudar a construir uma ferramenta que impacta positivamente a saúde pública brasileira! 🇧🇷
