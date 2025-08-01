# ACS Mobile MVP

Sistema móvel para Agentes Comunitários de Saúde, evoluindo o e-SUS Território com foco em operação offline, IA integrada e usabilidade otimizada.

## 📋 Visão Geral

O ACS Mobile é um aplicativo desenvolvido especificamente para Agentes Comunitários de Saúde no Brasil, com o objetivo de:

- **Simplificar cadastros** individuais e familiares em até 3 etapas
- **Otimizar visitas domiciliares** com registro em 2-3 cliques
- **Oferecer relatórios dinâmicos** com filtros para gestores
- **Integrar IA offline** para validação, busca e sugestões
- **Garantir operação robusta** em dispositivos Android 4.4+ com 1GB RAM

## 🎯 Objetivos do MVP

### Funcionalidades Prioritárias
- ✅ **Cadastro Simplificado** (ACS-201, ACS-217): 3 etapas com validação em tempo real
- ✅ **Visitas Domiciliares** (ACS-207, ACS-208, ACS-209): Registro offline em 2-3 cliques
- ✅ **Sincronização Offline** (ACS-213, ACS-223): Sync robusta em <2 minutos
- ✅ **Busca Unificada** (ACS-214, ACS-220): CPF/CNS/nome com tolerância a erros
- ✅ **Relatórios Dinâmicos** (ACS-211): Filtros e exportação PDF/CSV
- ✅ **Sistema de Login** (ACS-216): Autenticação via CPF/senha

### Indicadores de Sucesso
- 90% de satisfação em testes de usabilidade
- Cadastro de cidadão em <2 minutos
- 95% de domicílios cadastrados em 6 meses
- Sincronização offline-online em <2 minutos
- Relatórios gerados em <10 segundos

## 🏗️ Arquitetura Técnica

### Stack Tecnológica
- **Frontend**: React Native 0.72+ com TypeScript
- **Estado**: Redux Toolkit + Redux Saga
- **UI**: React Native Paper (Material Design)
- **Banco Local**: SQLite + SQLCipher (criptografia)
- **IA Offline**: TensorFlow Lite + modelos quantizados
- **Sincronização**: Sistema de filas com retry exponencial

### Estrutura do Projeto
```
src/
├── components/          # Componentes reutilizáveis
├── screens/            # Telas da aplicação
├── services/           # Lógica de negócio
├── store/              # Redux (estado global)
├── types/              # Definições TypeScript
├── ai/                 # Módulos de IA offline
├── database/           # Camada de dados SQLite
├── utils/              # Utilitários e helpers
└── assets/             # Recursos (imagens, ícones)
```

### Principais Características
- **Offline-First**: Todas as funcionalidades funcionam sem internet
- **Modular**: Componentes independentes e reutilizáveis
- **Performático**: Otimizado para dispositivos de 1GB RAM
- **Seguro**: Criptografia AES-256 para dados locais
- **Escalável**: Preparado para futuras funcionalidades online

## 📱 Compatibilidade

### Dispositivos Suportados
- **Android**: 4.4+ (API Level 19+)
- **RAM**: Mínimo 1GB, recomendado 2GB+
- **Armazenamento**: 1GB livre
- **Tela**: 6-7 polegadas
- **Conectividade**: WiFi/3G/4G (operação offline completa)

### Otimizações para Baixo Desempenho
- Bundle total <45MB
- Inicialização <5 segundos
- Uso de memória <400MB
- Modelos de IA quantizados <8MB total
- Lazy loading de módulos não essenciais

## 🤖 Inteligência Artificial Offline

### Modelos Integrados
1. **Validação de Cadastros** (ACS-221): Detecção de inconsistências
2. **Busca Inteligente** (ACS-220): Correção de erros de digitação
3. **Planejamento de Visitas** (ACS-219): Otimização de rotas
4. **Assistente de Formulários** (ACS-222): Sugestões automáticas

### Características Técnicas
- **TensorFlow Lite**: Modelos otimizados para mobile
- **Quantização**: int8 para reduzir tamanho
- **Performance**: Inferência <500ms
- **Memória**: <100MB para todos os modelos

## 🔄 Cronograma de Desenvolvimento

### Fases do Projeto
| Período | Sprint | Foco Principal |
|---------|--------|----------------|
| **Agosto 2025** | 0-1 | Setup + Login + Workshops |
| **Setembro 2025** | 2-3 | Cadastro + IA Básica |
| **Outubro 2025** | 4-5 | Visitas + Sincronização |
| **Novembro 2025** | 6-7 | Relatórios + IA Avançada |
| **Dezembro 2025** | 8-9 | Testes Alpha + Polimento |
| **Janeiro 2026** | 10-11 | Testes Beta + Ajustes |
| **Fevereiro 2026** | 12 | Release Candidate + Lançamento |

### Marcos Importantes
- **15/08/2025**: Workshops com ACS concluídos
- **30/09/2025**: Cadastro em 3 etapas funcional
- **31/10/2025**: Sincronização offline implementada
- **15/12/2025**: Testes alpha iniciados
- **31/01/2026**: Testes beta concluídos
- **16/02/2026**: 🚀 **Lançamento do MVP**

## 🛡️ Segurança e Privacidade

### Criptografia
- **Banco de Dados**: SQLCipher com AES-256
- **Dados em Trânsito**: TLS 1.3
- **Chaves**: PBKDF2-SHA512 + salt único
- **Integridade**: HMAC-SHA512

### Conformidade
- **LGPD**: Consentimento explícito e direito ao esquecimento
- **e-SUS**: Compatibilidade com padrões ministeriais
- **Auditoria**: Logs de acesso e modificações

## 📊 Testes e Qualidade

### Estratégia de Testes
- **Unitários**: >80% cobertura de código
- **Integração**: Fluxos completos end-to-end
- **Performance**: Dispositivos de 1GB RAM
- **Usabilidade**: Testes com ACS reais
- **Segurança**: Auditoria OWASP Mobile

### Cenários Críticos
- Cadastro completo em <2 minutos
- Visita domiciliar em <30 segundos
- Busca com resposta <1 segundo
- Sincronização com 100+ registros
- Operação 8h offline contínuas

## 🚀 Configuração do Ambiente

### Pré-requisitos
```bash
# Node.js 18+
node --version

# React Native CLI
npm install -g react-native-cli

# Android Studio (para desenvolvimento Android)
# JDK 11 ou superior
```

### Instalação
```bash
# Clone o repositório
git clone [URL_DO_REPOSITORIO]
cd AppACS

# Instale as dependências
npm install

# Para Android
npx react-native run-android

# Para iOS (futuro)
npx react-native run-ios
```

### Scripts Disponíveis
```bash
npm run android          # Executa no Android
npm run start           # Inicia o Metro bundler
npm run test            # Executa testes unitários
npm run test:e2e        # Executa testes E2E
npm run lint            # Verifica qualidade do código
npm run build:android   # Build de produção Android
```

## 📚 Documentação Técnica

### Documentos Principais
- 📋 [**Arquitetura Técnica**](./ARQUITETURA_TECNICA.md) - Detalhes da arquitetura
- 📅 [**Plano de Sprints**](./PLANO_SPRINTS.md) - Cronograma detalhado
- 🛠️ [**Tecnologias Recomendadas**](./TECNOLOGIAS_RECOMENDADAS.md) - Stack técnica
- 🧪 [**Cenários de Teste**](./CENARIOS_TESTE.md) - Estratégia de testes
- ⚠️ [**Soluções e Riscos**](./SOLUCOES_RISCOS.md) - Mitigação de riscos

### APIs e Integrações
- **PEC (Prontuário Eletrônico do Cidadão)**
- **Saúde Simples**
- **e-SUS Território** (compatibilidade)

## 🤝 Contribuição

### Equipe de Desenvolvimento
- **Product Owner**: Representante dos ACS e gestores
- **Scrum Master**: Facilitador ágil
- **Desenvolvedores**: 2 Frontend, 2 Backend, 1 AI/ML, 1 DevOps
- **QA**: Especialista em testes
- **UX/UI**: Designer de experiência

### Padrões de Código
- **TypeScript**: Tipagem estática obrigatória
- **ESLint + Prettier**: Formatação automática
- **Conventional Commits**: Padrão de mensagens
- **Husky**: Pre-commit hooks

### Processo de Review
1. **Feature Branch**: Uma branch por funcionalidade
2. **Pull Request**: Review obrigatório
3. **Testes**: CI/CD automático
4. **Aprovação**: Mínimo 2 aprovações

## 📞 Suporte e Contato

### Durante o Desenvolvimento
- **Issues**: GitHub Issues para bugs e melhorias
- **Discussões**: GitHub Discussions para dúvidas
- **Workshops**: Sessões quinzenais com stakeholders

### Canais de Comunicação
- **Slack**: Comunicação da equipe
- **Jira**: Gestão de sprints
- **Confluence**: Documentação colaborativa

## 📄 Licença

Este projeto está licenciado sob [LICENÇA A DEFINIR] - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🏆 Reconhecimentos

### Stakeholders
- **ACS**: Agentes Comunitários de Saúde (usuários finais)
- **Gestores**: Coordenadores de equipes
- **Ministério da Saúde**: Órgão regulador
- **OM30**: Equipe de desenvolvimento

### Tecnologias Open Source
- React Native, Redux, SQLite, TensorFlow Lite
- Bibliotecas de IA e processamento de texto
- Ferramentas de desenvolvimento e testes

---

**Status do Projeto**: 🏗️ **Em Desenvolvimento** | **Início**: Agosto 2025 | **Lançamento MVP**: Fevereiro 2026

Para mais informações técnicas, consulte a [documentação completa](./docs/) ou entre em contato com a equipe de desenvolvimento.
