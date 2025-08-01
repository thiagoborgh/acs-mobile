# Arquitetura Técnica - ACS Mobile MVP

## 1. Visão Geral da Arquitetura

### 1.1 Princípios Arquiteturais
- **Offline-First**: Todas as funcionalidades devem funcionar sem conexão
- **Modular**: Componentes independentes e reutilizáveis
- **Performance**: Otimizado para dispositivos Android 4.4+ com 1GB RAM
- **Segurança**: Criptografia AES-256 para dados locais
- **Escalabilidade**: Preparado para futuras funcionalidades online (IA 30)

### 1.2 Stack Tecnológica Recomendada

#### Front-end (Híbrido)
- **React Native 0.72+**: Performance nativa com código compartilhado
- **TypeScript**: Tipagem estática para maior robustez
- **React Navigation 6**: Navegação fluida e otimizada
- **React Native Reanimated 3**: Animações performáticas
- **React Native Gesture Handler**: Gestos nativos
- **React Native Paper**: UI Components seguindo Material Design

#### Back-end Local (SQLite + Node.js)
- **SQLite 3.45+**: Banco local leve e performático
- **SQLCipher**: Criptografia de banco de dados
- **Node.js**: Runtime para lógica de negócio local
- **Express.js**: API local para sincronização
- **Waterline ORM**: Abstração de banco de dados

#### IA Offline
- **TensorFlow Lite**: Modelos de IA otimizados para mobile
- **ONNX Runtime**: Execução de modelos cross-platform
- **FuzzySet.js**: Busca tolerante a erros
- **Levenshtein Distance**: Correção de texto
- **ML Kit (Google)**: OCR e processamento de texto

#### Sincronização e Integração
- **Realm Sync**: Sincronização offline-online robusta
- **Axios**: Cliente HTTP para APIs
- **Queue**: Sistema de filas para sincronização
- **Crypto-JS**: Criptografia adicional
- **React Native NetInfo**: Detecção de conectividade

## 2. Arquitetura de Camadas

```
┌─────────────────────────────────────────┐
│              UI LAYER                   │
│  React Native + TypeScript + Paper     │
├─────────────────────────────────────────┤
│           BUSINESS LAYER                │
│  Redux + Saga + AI Services + Utils    │
├─────────────────────────────────────────┤
│            DATA LAYER                   │
│  SQLite + SQLCipher + Realm Sync       │
├─────────────────────────────────────────┤
│           PLATFORM LAYER                │
│  Android APIs + Hardware + Sensors     │
└─────────────────────────────────────────┘
```

### 2.1 UI Layer (Apresentação)
- **Screens**: Telas principais do aplicativo
- **Components**: Componentes reutilizáveis
- **Navigation**: Estrutura de navegação
- **Styles**: Tema e estilos globais
- **Assets**: Imagens, ícones e recursos

### 2.2 Business Layer (Lógica de Negócio)
- **Redux Store**: Gerenciamento de estado global
- **Services**: Lógica de negócio específica
- **AI Services**: Módulos de IA offline
- **Utils**: Utilitários e helpers
- **Validators**: Validações de dados

### 2.3 Data Layer (Dados)
- **Models**: Modelos de dados
- **Repositories**: Abstração de acesso a dados
- **Sync Engine**: Motor de sincronização
- **Cache**: Sistema de cache local
- **Migration**: Versionamento de banco

### 2.4 Platform Layer (Plataforma)
- **Native Modules**: Módulos específicos do Android
- **Hardware Access**: Câmera, GPS, sensores
- **File System**: Acesso ao sistema de arquivos
- **Networking**: Comunicação de rede

## 3. Módulos Principais

### 3.1 Módulo de Autenticação (ACS-216)
```typescript
interface AuthService {
  login(cpf: string, password: string): Promise<User>
  logout(): Promise<void>
  recoverPassword(cpf: string): Promise<void>
  validateToken(): Promise<boolean>
}
```

### 3.2 Módulo de Cadastro (ACS-201, ACS-217)
```typescript
interface CadastroService {
  createCidadao(data: CidadaoData): Promise<Cidadao>
  createDomicilio(data: DomicilioData): Promise<Domicilio>
  validateStep(step: number, data: any): Promise<ValidationResult>
  saveDraft(data: any): Promise<void>
}
```

### 3.3 Módulo de Visitas (ACS-207, ACS-208, ACS-209)
```typescript
interface VisitaService {
  createVisitaCidadao(cidadaoId: string, data: VisitaData): Promise<Visita>
  createVisitaFamilia(familiaId: string, data: VisitaData): Promise<Visita>
  createVisitaImovel(imovelId: string, data: VisitaData): Promise<Visita>
  getVisitasPendentes(): Promise<Visita[]>
}
```

### 3.4 Módulo de Busca (ACS-214, ACS-220)
```typescript
interface BuscaService {
  searchUnified(query: string): Promise<SearchResult[]>
  searchWithFuzzy(query: string): Promise<SearchResult[]>
  suggestCorrections(query: string): Promise<string[]>
}
```

### 3.5 Módulo de Relatórios (ACS-211)
```typescript
interface RelatorioService {
  generateReport(filters: ReportFilters): Promise<Report>
  exportToPDF(report: Report): Promise<string>
  exportToCSV(report: Report): Promise<string>
}
```

### 3.6 Módulo de Sincronização (ACS-213, ACS-223)
```typescript
interface SyncService {
  syncOfflineToOnline(): Promise<SyncResult>
  syncOnlineToOffline(): Promise<SyncResult>
  validateConsistency(): Promise<ValidationResult>
  getLastSyncTime(): Promise<Date>
}
```

### 3.7 Módulos de IA Offline

#### 3.7.1 Validação de Cadastros (ACS-221)
```typescript
interface ValidationAI {
  validateCPF(cpf: string): Promise<ValidationResult>
  validateAddress(address: AddressData): Promise<ValidationResult>
  detectInconsistencies(data: any): Promise<Inconsistency[]>
}
```

#### 3.7.2 Busca Inteligente (ACS-220)
```typescript
interface SearchAI {
  fuzzySearch(query: string, dataset: any[]): Promise<SearchResult[]>
  correctTypos(text: string): Promise<string>
  suggestAlternatives(query: string): Promise<string[]>
}
```

#### 3.7.3 Planejamento de Visitas (ACS-219)
```typescript
interface VisitPlanningAI {
  optimizeRoute(visits: Visita[]): Promise<OptimizedRoute>
  suggestPriorities(visits: Visita[]): Promise<PriorityList>
  recommendVisitTime(cidadao: Cidadao): Promise<TimeRecommendation>
}
```

#### 3.7.4 Assistente de Preenchimento (ACS-222)
```typescript
interface FormAssistantAI {
  suggestFieldValues(context: FormContext): Promise<Suggestion[]>
  predictMotiveVisit(cidadao: Cidadao): Promise<string[]>
  autoComplete(field: string, partialValue: string): Promise<string[]>
}
```

## 4. Banco de Dados Local

### 4.1 Estrutura de Tabelas Principais

```sql
-- Cidadãos
CREATE TABLE cidadaos (
    id TEXT PRIMARY KEY,
    cpf TEXT UNIQUE,
    cns TEXT,
    nome TEXT NOT NULL,
    data_nascimento DATE,
    telefone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    sync_status INTEGER DEFAULT 0, -- 0: pendente, 1: sincronizado
    sync_hash TEXT
);

-- Domicílios
CREATE TABLE domicilios (
    id TEXT PRIMARY KEY,
    endereco TEXT NOT NULL,
    numero TEXT,
    bairro TEXT,
    cep TEXT,
    microarea TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    sync_status INTEGER DEFAULT 0,
    sync_hash TEXT
);

-- Visitas
CREATE TABLE visitas (
    id TEXT PRIMARY KEY,
    tipo TEXT NOT NULL, -- 'cidadao', 'familia', 'imovel'
    target_id TEXT NOT NULL,
    data_visita DATETIME NOT NULL,
    motivo TEXT,
    observacoes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    sync_status INTEGER DEFAULT 0,
    sync_hash TEXT
);

-- Relatórios (cache)
CREATE TABLE relatorios_cache (
    id TEXT PRIMARY KEY,
    filtros TEXT, -- JSON
    dados TEXT, -- JSON
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME
);
```

### 4.2 Índices para Performance

```sql
CREATE INDEX idx_cidadaos_cpf ON cidadaos(cpf);
CREATE INDEX idx_cidadaos_cns ON cidadaos(cns);
CREATE INDEX idx_cidadaos_nome ON cidadaos(nome);
CREATE INDEX idx_visitas_data ON visitas(data_visita);
CREATE INDEX idx_sync_status ON cidadaos(sync_status);
```

## 5. Segurança e Criptografia

### 5.1 Criptografia de Dados
- **Banco de Dados**: SQLCipher com AES-256
- **Arquivos**: AES-256 para dados sensíveis
- **Transmissão**: TLS 1.3 para comunicação com servidor
- **Chaves**: Derivação PBKDF2 com salt único por usuário

### 5.2 Controle de Acesso
```typescript
interface SecurityService {
  encryptSensitiveData(data: any): Promise<string>
  decryptSensitiveData(encryptedData: string): Promise<any>
  generateHash(data: any): string
  validateIntegrity(data: any, hash: string): boolean
}
```

## 6. Performance e Otimização

### 6.1 Otimizações para Dispositivos de 1GB RAM
- **Lazy Loading**: Carregamento sob demanda
- **Memory Pool**: Reutilização de objetos
- **Image Optimization**: Compressão automática de imagens
- **Bundle Splitting**: Divisão do código em chunks
- **Database Indexing**: Índices otimizados

### 6.2 Estratégias de Cache
```typescript
interface CacheService {
  set(key: string, value: any, ttl?: number): Promise<void>
  get(key: string): Promise<any>
  invalidate(pattern: string): Promise<void>
  cleanup(): Promise<void>
}
```

## 7. Integração com Sistemas Externos

### 7.1 PEC (Prontuário Eletrônico do Cidadão)
```typescript
interface PECIntegration {
  syncCidadao(cidadao: Cidadao): Promise<void>
  getCidadaoFromPEC(cpf: string): Promise<Cidadao>
  updateProntuario(prontuario: Prontuario): Promise<void>
}
```

### 7.2 Saúde Simples
```typescript
interface SaudeSimples {
  exportRelatorio(relatorio: Relatorio): Promise<void>
  importConfiguracoes(): Promise<Configuracao[]>
  validateCompatibility(): Promise<boolean>
}
```

## 8. Testes e Qualidade

### 8.1 Estratégia de Testes
- **Unit Tests**: Jest + React Native Testing Library
- **Integration Tests**: Detox para E2E
- **Performance Tests**: Flipper + React DevTools
- **Security Tests**: OWASP Mobile Security

### 8.2 Métricas de Qualidade
- Cobertura de testes: >80%
- Performance: <2s para cadastro
- Memory usage: <200MB
- Battery consumption: <5% por hora

## 9. Monitoramento e Analytics

### 9.1 Crash Reporting
- **Crashlytics**: Relatórios de crashes
- **Performance Monitoring**: APM customizado
- **Usage Analytics**: Analytics offline

### 9.2 Métricas de Negócio
```typescript
interface Analytics {
  trackCadastro(success: boolean, duration: number): void
  trackVisita(tipo: string, duration: number): void
  trackSync(duration: number, recordsCount: number): void
  trackError(error: Error, context: string): void
}
```

## 10. Deployment e DevOps

### 10.1 Build Pipeline
- **CI/CD**: GitHub Actions
- **Code Quality**: ESLint + Prettier + SonarQube
- **Security Scan**: SAST + Dependency Check
- **Testing**: Automated test suite

### 10.2 Release Strategy
- **Staged Rollout**: 10% → 50% → 100%
- **Feature Flags**: Controle de funcionalidades
- **A/B Testing**: Testes de usabilidade
- **Rollback**: Capacidade de rollback rápido

## 11. Considerações Futuras (IA 30)

### 11.1 Preparação para Versão Online
- **API Gateway**: Preparado para APIs cloud
- **Real-time Sync**: WebSocket support
- **Cloud AI**: Integração com modelos online
- **Microservices**: Arquitetura preparada

### 11.2 Extensibilidade
- **Plugin System**: Arquitetura de plugins
- **Module Federation**: Carregamento dinâmico
- **Feature Modules**: Módulos independentes
- **API Versioning**: Versionamento de APIs

---

Esta arquitetura está preparada para atender todos os requisitos do MVP, mantendo flexibilidade para futuras expansões.
