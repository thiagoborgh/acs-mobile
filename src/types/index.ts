// Tipos base do domínio ACS

export interface Cidadao {
  id: string;
  cpf?: string;
  cns?: string;
  nome: string;
  nomeNormalizado: string; // Para busca fuzzy
  dataNascimento: Date;
  sexo: 'M' | 'F';
  telefone?: string;
  email?: string;
  nomeMae?: string;
  estadoCivil?: 'solteiro' | 'casado' | 'divorciado' | 'viuvo' | 'uniao_estavel';
  escolaridade?: 'analfabeto' | 'fundamental' | 'medio' | 'superior' | 'pos_graduacao';
  profissao?: string;
  renda?: number;
  endereco: Endereco;
  domicilioId: string;
  responsavelFamiliar?: string; // ID do responsável se menor de idade
  condicoesSaude: CondicaoSaude[];
  observacoes?: string;
  microarea: string;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: SyncStatus;
  syncHash?: string;
  version: number;
}

export interface Domicilio {
  id: string;
  endereco: Endereco;
  tipoImovel: 'casa' | 'apartamento' | 'comercio' | 'outros';
  materialPredominante: 'alvenaria' | 'madeira' | 'misto' | 'outros';
  numeroComodos: number;
  abastecimentoAgua: 'rede_publica' | 'poco' | 'cisterna' | 'outros';
  tratamentoEsgoto: 'rede_publica' | 'fossa' | 'ceu_aberto' | 'outros';
  destinoLixo: 'coleta_publica' | 'queimado' | 'enterrado' | 'outros';
  energiaEletrica: boolean;
  microarea: string;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: SyncStatus;
  syncHash?: string;
  version: number;
}

export interface Endereco {
  logradouro: string;
  numero?: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  pontoReferencia?: string;
  coordenadas?: {
    latitude: number;
    longitude: number;
  };
}

export interface Visita {
  id: string;
  tipo: 'cidadao' | 'familia' | 'imovel';
  targetId: string; // ID do cidadão, família ou imóvel
  dataVisita: Date;
  motivo: MotivoVisita;
  desfecho: DesfechoVisita;
  observacoes?: string;
  acoesRealizadas: string[];
  proximaVisita?: Date;
  coordenadas?: {
    latitude: number;
    longitude: number;
  };
  tempoGasto?: number; // Em minutos
  acsId: string;
  createdAt: Date;
  updatedAt: Date;
  syncStatus: SyncStatus;
  syncHash?: string;
}

export interface CondicaoSaude {
  codigo: string;
  nome: string;
  cid10?: string;
  dataIdentificacao: Date;
  situacao: 'ativa' | 'resolvida' | 'controlada' | 'em_tratamento';
  observacoes?: string;
}

export interface MotivoVisita {
  codigo: string;
  descricao: string;
  categoria: 'promocao' | 'prevencao' | 'tratamento' | 'orientacao' | 'outros';
}

export interface DesfechoVisita {
  codigo: string;
  descricao: string;
  satisfatorio: boolean;
  requerSeguimento: boolean;
}

export interface Usuario {
  id: string;
  cpf: string;
  nome: string;
  tipo: 'acs' | 'gestor' | 'admin';
  microareas: string[];
  municipio: string;
  unidadeSaude: string;
  telefone?: string;
  email?: string;
  ativo: boolean;
  ultimoLogin?: Date;
  configuracoes: ConfiguracaoUsuario;
}

export interface ConfiguracaoUsuario {
  notificacoes: boolean;
  sincronizacaoAutomatica: boolean;
  frequenciaSincronizacao: 15 | 30 | 60; // Minutos
  sincronizarApenasWifi: boolean;
  temaEscuro: boolean;
  tamanhoFonte: 'pequeno' | 'medio' | 'grande';
  idioma: 'pt-BR';
}

// Tipos de sincronização
export type SyncStatus = 0 | 1 | 2; // 0: pendente, 1: sincronizado, 2: erro

export interface SyncOperation {
  id: string;
  tableName: string;
  recordId: string;
  operation: 'INSERT' | 'UPDATE' | 'DELETE';
  data: any;
  priority: number; // 1: alta, 5: normal, 10: baixa
  attempts: number;
  maxAttempts: number;
  nextAttempt?: Date;
  createdAt: Date;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
}

export interface SyncResult {
  success: boolean;
  recordsProcessed: number;
  recordsSuccess: number;
  recordsFailed: number;
  errors: SyncError[];
  duration: number; // Em milissegundos
}

export interface SyncError {
  recordId: string;
  tableName: string;
  operation: string;
  error: string;
  timestamp: Date;
}

// Tipos de relatórios
export interface RelatorioFiltros {
  dataInicio: Date;
  dataFim: Date;
  microareas?: string[];
  acs?: string[];
  faixaEtaria?: {
    min: number;
    max: number;
  };
  sexo?: 'M' | 'F';
  condicoesSaude?: string[];
  situacaoCadastral?: 'ativo' | 'inativo' | 'todos';
}

export interface DadosRelatorio {
  titulo: string;
  periodo: string;
  filtros: RelatorioFiltros;
  indicadores: IndicadorRelatorio[];
  graficos: GraficoRelatorio[];
  tabelas: TabelaRelatorio[];
  generatedAt: Date;
  generatedBy: string;
}

export interface IndicadorRelatorio {
  nome: string;
  valor: number | string;
  unidade?: string;
  variacao?: {
    valor: number;
    periodo: string;
    tipo: 'aumento' | 'reducao' | 'estavel';
  };
  meta?: number;
  formato: 'numero' | 'percentual' | 'moeda' | 'texto';
}

export interface GraficoRelatorio {
  titulo: string;
  tipo: 'linha' | 'barra' | 'pizza' | 'area';
  dados: any[];
  configuracao: any;
}

export interface TabelaRelatorio {
  titulo: string;
  colunas: string[];
  dados: any[][];
  totalizadores?: any[];
}

// Tipos de IA
export interface ValidationResult {
  valid: boolean;
  confidence: number;
  issues: ValidationIssue[];
  suggestions: ValidationSuggestion[];
}

export interface ValidationIssue {
  field: string;
  type: 'error' | 'warning' | 'info';
  message: string;
  code: string;
  severity: number; // 1-10
}

export interface ValidationSuggestion {
  field: string;
  suggestion: string;
  confidence: number;
  reason: string;
}

export interface SearchResult {
  id: string;
  type: 'cidadao' | 'domicilio' | 'visita';
  score: number;
  data: any;
  highlights: string[];
}

export interface OptimizedRoute {
  visits: Visita[];
  totalDistance: number; // Em metros
  estimatedTime: number; // Em minutos
  fuelSaving?: number; // Percentual
  waypoints: {
    latitude: number;
    longitude: number;
    order: number;
    visitId: string;
  }[];
}

// Tipos de notificação
export interface Notificacao {
  id: string;
  tipo: 'info' | 'warning' | 'error' | 'success';
  titulo: string;
  mensagem: string;
  acao?: {
    label: string;
    onPress: () => void;
  };
  autoDismiss?: number; // Milissegundos
  persistente?: boolean;
  createdAt: Date;
  readAt?: Date;
}

// Tipos de configuração do app
export interface AppConfig {
  version: string;
  buildNumber: string;
  environment: 'development' | 'staging' | 'production';
  apiBaseUrl: string;
  enableAI: boolean;
  enableOfflineMode: boolean;
  maxCacheSize: number;
  syncInterval: number;
  features: {
    [key: string]: boolean;
  };
}

// Tipos de métricas e analytics
export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp: number;
  userId?: string;
  sessionId: string;
}

export interface PerformanceMetrics {
  appStartTime: number;
  screenLoadTimes: Record<string, number>;
  searchResponseTime: number;
  syncDuration: number;
  memoryUsage: number;
  crashCount: number;
  errorCount: number;
}

// Tipos de erro
export interface AppError {
  code: string;
  message: string;
  stack?: string;
  context?: Record<string, any>;
  timestamp: Date;
  userId?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

// Tipos de cache
export interface CacheItem<T = any> {
  key: string;
  data: T;
  timestamp: number;
  ttl: number; // Time to live em milissegundos
  version: string;
}

// Tipos de segurança
export interface EncryptedData {
  encrypted: string;
  iv: string;
  tag?: string;
  algorithm: string;
}

export interface SecurityContext {
  userId: string;
  permissions: string[];
  encryptionKey: string;
  sessionToken: string;
  expiresAt: Date;
}
