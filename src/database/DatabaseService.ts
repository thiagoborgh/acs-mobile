/**
 * Serviço de banco de dados SQLite para ACS Mobile
 */

// @ts-ignore - SQLite será instalado posteriormente
import SQLite from 'react-native-sqlite-storage';

// Configuração do SQLite
if (typeof __DEV__ !== 'undefined' && __DEV__) {
  SQLite.DEBUG(true);
}
SQLite.enablePromise(true);

export interface DatabaseConnection {
  database: SQLite.SQLiteDatabase;
  isOpen: boolean;
}

export class DatabaseService {
  private static instance: DatabaseService;
  private db: SQLite.SQLiteDatabase | null = null;
  private isInitialized = false;

  private readonly config = {
    name: 'acs_mobile.db',
    location: 'default',
    createFromLocation: '~www/acs_mobile.db',
  };

  static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  /**
   * Inicializa o banco de dados
   */
  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      this.db = await SQLite.openDatabase(this.config);
      await this.createTables();
      await this.runMigrations();
      this.isInitialized = true;
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Failed to initialize database:', error);
      throw error;
    }
  }

  /**
   * Fecha a conexão com o banco de dados
   */
  async close(): Promise<void> {
    if (this.db) {
      await this.db.close();
      this.db = null;
      this.isInitialized = false;
    }
  }

  /**
   * Obtém a instância do banco de dados
   */
  getDatabase(): SQLite.SQLiteDatabase {
    if (!this.db || !this.isInitialized) {
      throw new Error('Database not initialized');
    }
    return this.db;
  }

  /**
   * Cria as tabelas do banco de dados
   */
  private async createTables(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const tables = [
      // Tabela de cidadãos
      `CREATE TABLE IF NOT EXISTS cidadaos (
        id TEXT PRIMARY KEY,
        cpf TEXT UNIQUE,
        cns TEXT,
        nome TEXT NOT NULL,
        nome_normalizado TEXT,
        data_nascimento INTEGER,
        sexo TEXT CHECK(sexo IN ('M', 'F')),
        telefone TEXT,
        email TEXT,
        nome_mae TEXT,
        estado_civil TEXT,
        escolaridade TEXT,
        profissao TEXT,
        renda REAL,
        endereco_json TEXT, -- JSON do endereço
        domicilio_id TEXT,
        responsavel_familiar TEXT,
        condicoes_saude_json TEXT, -- JSON das condições de saúde
        observacoes TEXT,
        microarea TEXT,
        created_at INTEGER DEFAULT (strftime('%s', 'now')),
        updated_at INTEGER DEFAULT (strftime('%s', 'now')),
        sync_status INTEGER DEFAULT 0,
        sync_hash TEXT,
        version INTEGER DEFAULT 1
      )`,

      // Tabela de domicílios
      `CREATE TABLE IF NOT EXISTS domicilios (
        id TEXT PRIMARY KEY,
        endereco_json TEXT NOT NULL, -- JSON do endereço
        tipo_imovel TEXT,
        material_predominante TEXT,
        numero_comodos INTEGER,
        abastecimento_agua TEXT,
        tratamento_esgoto TEXT,
        destino_lixo TEXT,
        energia_eletrica INTEGER DEFAULT 0,
        microarea TEXT,
        created_at INTEGER DEFAULT (strftime('%s', 'now')),
        updated_at INTEGER DEFAULT (strftime('%s', 'now')),
        sync_status INTEGER DEFAULT 0,
        sync_hash TEXT,
        version INTEGER DEFAULT 1
      )`,

      // Tabela de visitas
      `CREATE TABLE IF NOT EXISTS visitas (
        id TEXT PRIMARY KEY,
        tipo TEXT NOT NULL CHECK(tipo IN ('cidadao', 'familia', 'imovel')),
        target_id TEXT NOT NULL,
        data_visita INTEGER NOT NULL,
        motivo_json TEXT, -- JSON do motivo
        desfecho_json TEXT, -- JSON do desfecho
        observacoes TEXT,
        acoes_realizadas_json TEXT, -- JSON das ações
        proxima_visita INTEGER,
        coordenadas_json TEXT, -- JSON das coordenadas
        tempo_gasto INTEGER,
        acs_id TEXT,
        created_at INTEGER DEFAULT (strftime('%s', 'now')),
        updated_at INTEGER DEFAULT (strftime('%s', 'now')),
        sync_status INTEGER DEFAULT 0,
        sync_hash TEXT
      )`,

      // Tabela de usuários
      `CREATE TABLE IF NOT EXISTS usuarios (
        id TEXT PRIMARY KEY,
        cpf TEXT UNIQUE NOT NULL,
        nome TEXT NOT NULL,
        tipo TEXT CHECK(tipo IN ('acs', 'gestor', 'admin')),
        microareas_json TEXT, -- JSON das microáreas
        municipio TEXT,
        unidade_saude TEXT,
        telefone TEXT,
        email TEXT,
        ativo INTEGER DEFAULT 1,
        ultimo_login INTEGER,
        configuracoes_json TEXT, -- JSON das configurações
        created_at INTEGER DEFAULT (strftime('%s', 'now')),
        updated_at INTEGER DEFAULT (strftime('%s', 'now'))
      )`,

      // Tabela de sincronização
      `CREATE TABLE IF NOT EXISTS sync_operations (
        id TEXT PRIMARY KEY,
        table_name TEXT NOT NULL,
        record_id TEXT NOT NULL,
        operation TEXT NOT NULL CHECK(operation IN ('INSERT', 'UPDATE', 'DELETE')),
        data_json TEXT NOT NULL,
        priority INTEGER DEFAULT 5,
        attempts INTEGER DEFAULT 0,
        max_attempts INTEGER DEFAULT 3,
        next_attempt INTEGER,
        created_at INTEGER DEFAULT (strftime('%s', 'now')),
        status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'processing', 'completed', 'failed')),
        error TEXT
      )`,

      // Tabela de cache
      `CREATE TABLE IF NOT EXISTS cache (
        key TEXT PRIMARY KEY,
        data_json TEXT NOT NULL,
        timestamp INTEGER DEFAULT (strftime('%s', 'now')),
        ttl INTEGER NOT NULL,
        version TEXT
      )`,

      // Tabela de logs
      `CREATE TABLE IF NOT EXISTS logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        level TEXT NOT NULL,
        message TEXT NOT NULL,
        context_json TEXT,
        timestamp INTEGER DEFAULT (strftime('%s', 'now')),
        user_id TEXT
      )`,

      // Tabela de configurações do app
      `CREATE TABLE IF NOT EXISTS app_config (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at INTEGER DEFAULT (strftime('%s', 'now'))
      )`,
    ];

    for (const table of tables) {
      await this.db.executeSql(table);
    }
  }

  /**
   * Cria índices para otimização de performance
   */
  private async createIndexes(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const indexes = [
      // Índices para cidadãos
      'CREATE INDEX IF NOT EXISTS idx_cidadaos_cpf ON cidadaos(cpf)',
      'CREATE INDEX IF NOT EXISTS idx_cidadaos_cns ON cidadaos(cns)',
      'CREATE INDEX IF NOT EXISTS idx_cidadaos_nome ON cidadaos(nome_normalizado)',
      'CREATE INDEX IF NOT EXISTS idx_cidadaos_microarea ON cidadaos(microarea)',
      'CREATE INDEX IF NOT EXISTS idx_cidadaos_sync ON cidadaos(sync_status, updated_at)',

      // Índices para visitas
      'CREATE INDEX IF NOT EXISTS idx_visitas_target ON visitas(target_id)',
      'CREATE INDEX IF NOT EXISTS idx_visitas_data ON visitas(data_visita)',
      'CREATE INDEX IF NOT EXISTS idx_visitas_acs ON visitas(acs_id)',
      'CREATE INDEX IF NOT EXISTS idx_visitas_tipo ON visitas(tipo)',

      // Índices para sincronização
      'CREATE INDEX IF NOT EXISTS idx_sync_status ON sync_operations(status, priority)',
      'CREATE INDEX IF NOT EXISTS idx_sync_table ON sync_operations(table_name, record_id)',

      // Índices para cache
      'CREATE INDEX IF NOT EXISTS idx_cache_timestamp ON cache(timestamp)',
      'CREATE INDEX IF NOT EXISTS idx_cache_ttl ON cache(ttl)',

      // Índices compostos
      'CREATE INDEX IF NOT EXISTS idx_cidadaos_search ON cidadaos(nome_normalizado, cpf, cns)',
      'CREATE INDEX IF NOT EXISTS idx_visitas_recent ON visitas(acs_id, data_visita DESC)',
    ];

    for (const index of indexes) {
      await this.db.executeSql(index);
    }
  }

  /**
   * Executa migrações do banco de dados
   */
  private async runMigrations(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    // Verifica versão atual do banco
    const [result] = await this.db.executeSql(
      'SELECT value FROM app_config WHERE key = ?',
      ['db_version']
    );

    let currentVersion = 0;
    if (result.rows.length > 0) {
      currentVersion = parseInt(result.rows.item(0).value);
    }

    const targetVersion = 1; // Versão atual do schema

    if (currentVersion < targetVersion) {
      console.log(`Running migrations from v${currentVersion} to v${targetVersion}`);
      
      // Criar índices se necessário
      if (currentVersion === 0) {
        await this.createIndexes();
      }

      // Atualizar versão do banco
      await this.db.executeSql(
        'INSERT OR REPLACE INTO app_config (key, value) VALUES (?, ?)',
        ['db_version', targetVersion.toString()]
      );

      console.log('Database migrations completed');
    }
  }

  /**
   * Executa uma query SQL
   */
  async executeSql(
    sql: string,
    params: any[] = []
  ): Promise<SQLite.ResultSet[]> {
    if (!this.db) throw new Error('Database not initialized');

    try {
      return await this.db.executeSql(sql, params);
    } catch (error) {
      console.error('SQL execution error:', { sql, params, error });
      throw error;
    }
  }

  /**
   * Executa transação
   */
  async transaction(
    callback: (tx: any) => Promise<void>
  ): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      this.db!.transaction(
        async (tx: any) => {
          try {
            await callback(tx);
          } catch (error) {
            throw error;
          }
        },
        (error: any) => {
          console.error('Transaction error:', error);
          reject(error);
        },
        () => {
          resolve();
        }
      );
    });
  }

  /**
   * Limpa dados antigos do cache
   */
  async cleanupCache(): Promise<void> {
    const now = Date.now() / 1000;
    await this.executeSql(
      'DELETE FROM cache WHERE timestamp + ttl < ?',
      [now]
    );
  }

  /**
   * Otimiza o banco de dados
   */
  async optimize(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    try {
      // Limpa cache expirado
      await this.cleanupCache();

      // Limpa logs antigos (mais de 30 dias)
      const thirtyDaysAgo = (Date.now() - 30 * 24 * 60 * 60 * 1000) / 1000;
      await this.executeSql(
        'DELETE FROM logs WHERE timestamp < ?',
        [thirtyDaysAgo]
      );

      // Limpa operações de sync completadas antigas
      const sevenDaysAgo = (Date.now() - 7 * 24 * 60 * 60 * 1000) / 1000;
      await this.executeSql(
        'DELETE FROM sync_operations WHERE status = "completed" AND created_at < ?',
        [sevenDaysAgo]
      );

      // Executa VACUUM para compactar o banco
      await this.executeSql('VACUUM');

      console.log('Database optimization completed');
    } catch (error) {
      console.error('Database optimization error:', error);
    }
  }

  /**
   * Obtém estatísticas do banco de dados
   */
  async getStats(): Promise<Record<string, number>> {
    const stats: Record<string, number> = {};

    try {
      // Contagem de registros por tabela
      const tables = ['cidadaos', 'domicilios', 'visitas', 'sync_operations'];
      
      for (const table of tables) {
        const [result] = await this.executeSql(
          `SELECT COUNT(*) as count FROM ${table}`
        );
        stats[table] = result.rows.item(0).count;
      }

      // Tamanho do banco
      const [sizeResult] = await this.executeSql(
        'PRAGMA page_count; PRAGMA page_size;'
      );
      
      // Registros pendentes de sincronização
      const [syncResult] = await this.executeSql(
        'SELECT COUNT(*) as count FROM sync_operations WHERE status = "pending"'
      );
      stats.pendingSync = syncResult.rows.item(0).count;

      // Cache entries
      const [cacheResult] = await this.executeSql(
        'SELECT COUNT(*) as count FROM cache WHERE timestamp + ttl > ?',
        [Date.now() / 1000]
      );
      stats.activeCache = cacheResult.rows.item(0).count;

    } catch (error) {
      console.error('Error getting database stats:', error);
    }

    return stats;
  }

  /**
   * Backup do banco de dados
   */
  async backup(): Promise<string> {
    // Em uma implementação real, seria feito backup para arquivo
    // Por enquanto, retorna informações básicas
    const stats = await this.getStats();
    return JSON.stringify({
      timestamp: new Date().toISOString(),
      stats,
      version: '1.0.0'
    });
  }

  /**
   * Reset completo do banco de dados (apenas para desenvolvimento)
   */
  async reset(): Promise<void> {
    if (typeof __DEV__ === 'undefined' || !__DEV__) {
      throw new Error('Reset only allowed in development mode');
    }

    if (this.db) {
      await this.db.close();
    }

    // Remove o arquivo do banco
    await SQLite.deleteDatabase(this.config);
    
    // Reinicializa
    this.db = null;
    this.isInitialized = false;
    await this.initialize();

    console.log('Database reset completed');
  }
}
