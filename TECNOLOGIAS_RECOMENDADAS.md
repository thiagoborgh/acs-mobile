# Recomendações de Tecnologias - ACS Mobile MVP

## 1. Stack Tecnológica Detalhada

### 1.1 Frontend (React Native)

#### Framework Principal
```json
{
  "react-native": "^0.72.6",
  "react": "^18.2.0",
  "typescript": "^5.1.6"
}
```

**Justificativa**: React Native 0.72+ oferece melhor performance em dispositivos antigos (Android 4.4+) com New Architecture opcional, melhor gerenciamento de memória e suporte aprimorado para dispositivos de baixo desempenho.

#### Navegação e Estado
```json
{
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/stack": "^6.3.20",
  "@react-navigation/bottom-tabs": "^6.5.11",
  "@reduxjs/toolkit": "^1.9.7",
  "react-redux": "^8.1.3",
  "redux-saga": "^1.2.3",
  "redux-persist": "^6.0.0"
}
```

**Justificativa**: Redux Toolkit reduz boilerplate, Redux Saga gerencia side effects complexos (sync, IA), Redux Persist para persistência de estado offline.

#### UI Components
```json
{
  "react-native-paper": "^5.10.6",
  "react-native-vector-icons": "^10.0.2",
  "react-native-reanimated": "^3.5.4",
  "react-native-gesture-handler": "^2.13.4",
  "react-native-safe-area-context": "^4.7.4"
}
```

**Justificativa**: Paper segue Material Design, Reanimated 3 oferece animações performáticas, Gesture Handler para navegação fluida.

#### Formulários e Validação
```json
{
  "react-hook-form": "^7.47.0",
  "yup": "^1.3.3",
  "@hookform/resolvers": "^3.3.2",
  "react-native-mask-text": "^0.14.2"
}
```

**Justificativa**: React Hook Form é performático, Yup para validações complexas, mascaramento para CPF/telefone.

### 1.2 Backend Local (Node.js + SQLite)

#### Database e ORM
```json
{
  "react-native-sqlite-storage": "^6.0.1",
  "react-native-sqlite-2": "^3.7.1",
  "@react-native-async-storage/async-storage": "^1.19.3",
  "react-native-quick-sqlite": "^8.0.0-beta.2"
}
```

**Justificativa**: Quick SQLite oferece melhor performance que alternativas, suporte a transações e preparado para SQLCipher.

#### Criptografia e Segurança
```json
{
  "react-native-keychain": "^8.1.3",
  "crypto-js": "^4.1.1",
  "react-native-aes-crypto": "^2.1.0",
  "react-native-rsa-native": "^2.0.5"
}
```

**Justificativa**: Keychain para armazenamento seguro de credenciais, AES para criptografia de dados, RSA para chaves.

#### Networking e Sync
```json
{
  "axios": "^1.5.1",
  "@react-native-netinfo/netinfo": "^9.4.1",
  "react-native-background-job": "^3.0.0",
  "react-native-queue": "^1.1.4"
}
```

**Justificativa**: Axios com interceptors para retry, NetInfo para detecção de conectividade, Queue para sincronização em background.

### 1.3 Inteligência Artificial Offline

#### TensorFlow Lite
```json
{
  "react-native-tensorflow": "^0.1.2",
  "@tensorflow/tfjs": "^4.12.0",
  "@tensorflow/tfjs-react-native": "^0.8.0"
}
```

**Justificativa**: TensorFlow Lite otimizado para mobile, modelos quantizados para dispositivos de 1GB RAM.

#### Processamento de Texto e Busca
```json
{
  "fuzzyset.js": "^1.0.6",
  "levenshtein": "^1.0.5",
  "natural": "^6.6.2",
  "stopwords-iso": "^1.1.0"
}
```

**Justificativa**: FuzzySet para busca tolerante a erros, Levenshtein para correção, Natural para processamento de linguagem natural em português.

#### Modelos de IA Personalizados
```typescript
// Estrutura de modelos TensorFlow Lite
interface AIModels {
  validationModel: string;     // ~2MB - Validação de cadastros
  searchModel: string;         // ~1MB - Busca inteligente
  routeOptimization: string;   // ~3MB - Otimização de rotas
  formAssistant: string;       // ~1.5MB - Assistente de formulário
}
```

### 1.4 Geolocalização e Mapas

#### Localização
```json
{
  "react-native-geolocation-service": "^5.3.1",
  "@react-native-community/geolocation": "^3.2.1",
  "react-native-background-geolocation": "^4.13.4"
}
```

**Justificativa**: Geolocation Service com melhor precisão, Background Geolocation para tracking de rotas.

#### Mapas (Opcional - considerando limitações de dados)
```json
{
  "react-native-maps": "^1.8.0",
  "react-native-offline-maps": "^1.0.0"
}
```

**Justificativa**: Maps com suporte offline, considerando que muitos ACS trabalham em áreas com conectividade limitada.

### 1.5 DevOps e Ferramentas

#### Build e Deploy
```json
{
  "@react-native-community/cli": "^12.0.0",
  "react-native-code-push": "^8.1.0",
  "react-native-version": "^4.0.0"
}
```

**Justificativa**: CodePush para atualizações over-the-air, especialmente importante para correções rápidas.

#### Testing
```json
{
  "@testing-library/react-native": "^12.3.2",
  "jest": "^29.7.0",
  "detox": "^20.11.2",
  "@storybook/react-native": "^6.5.16"
}
```

**Justificativa**: Testing Library para testes de componentes, Detox para E2E, Storybook para documentação de componentes.

#### Code Quality
```json
{
  "eslint": "^8.51.0",
  "@typescript-eslint/parser": "^6.7.4",
  "prettier": "^3.0.3",
  "husky": "^8.0.3",
  "lint-staged": "^14.0.1"
}
```

**Justificativa**: ESLint + Prettier para consistência, Husky para pre-commit hooks.

## 2. Arquitetura de Dados

### 2.1 Estrutura SQLite Otimizada

```sql
-- Configurações de performance para dispositivos 1GB RAM
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA cache_size = 10000;
PRAGMA temp_store = MEMORY;
PRAGMA mmap_size = 268435456; -- 256MB

-- Tabelas principais com índices otimizados
CREATE TABLE cidadaos (
    id TEXT PRIMARY KEY,
    cpf TEXT UNIQUE NOT NULL,
    cns TEXT UNIQUE,
    nome TEXT NOT NULL,
    nome_normalizado TEXT, -- Para busca fuzzy
    data_nascimento DATE,
    telefone TEXT,
    endereco_completo TEXT,
    microarea TEXT,
    created_at INTEGER DEFAULT (strftime('%s', 'now')),
    updated_at INTEGER DEFAULT (strftime('%s', 'now')),
    sync_status INTEGER DEFAULT 0,
    sync_hash TEXT,
    version INTEGER DEFAULT 1
);

-- Índices compostos para performance
CREATE INDEX idx_cidadaos_search ON cidadaos(nome_normalizado, cpf, cns);
CREATE INDEX idx_cidadaos_microarea ON cidadaos(microarea, sync_status);
CREATE INDEX idx_cidadaos_sync ON cidadaos(sync_status, updated_at);

-- Full-text search para busca inteligente
CREATE VIRTUAL TABLE cidadaos_fts USING fts5(
    nome, cpf, cns, endereco_completo,
    content='cidadaos',
    content_rowid='rowid'
);
```

### 2.2 Schema de Sincronização

```sql
-- Controle de sincronização
CREATE TABLE sync_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    table_name TEXT NOT NULL,
    record_id TEXT NOT NULL,
    operation TEXT NOT NULL, -- 'INSERT', 'UPDATE', 'DELETE'
    data_before TEXT,
    data_after TEXT,
    timestamp INTEGER DEFAULT (strftime('%s', 'now')),
    sync_status INTEGER DEFAULT 0, -- 0: pendente, 1: sincronizado, 2: erro
    error_message TEXT
);

-- Queue de sincronização
CREATE TABLE sync_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    priority INTEGER DEFAULT 5, -- 1: alta, 5: normal, 10: baixa
    table_name TEXT NOT NULL,
    record_id TEXT NOT NULL,
    operation TEXT NOT NULL,
    payload TEXT NOT NULL, -- JSON
    attempts INTEGER DEFAULT 0,
    max_attempts INTEGER DEFAULT 3,
    next_attempt INTEGER,
    created_at INTEGER DEFAULT (strftime('%s', 'now'))
);
```

## 3. Modelos de IA Offline Personalizados

### 3.1 Modelo de Validação de Cadastros (ACS-221)

```python
# Script para treinar modelo de validação
import tensorflow as tf
from tensorflow.keras import layers

def create_validation_model():
    model = tf.keras.Sequential([
        layers.InputLayer(input_shape=(50,)),  # Features de entrada
        layers.Dense(32, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(16, activation='relu'),
        layers.Dense(3, activation='softmax')  # Válido, Inválido, Suspeito
    ])
    
    model.compile(
        optimizer='adam',
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model

# Converter para TensorFlow Lite
def convert_to_tflite(model):
    converter = tf.lite.TFLiteConverter.from_keras_model(model)
    converter.optimizations = [tf.lite.Optimize.DEFAULT]
    converter.target_spec.supported_types = [tf.float16]  # Reduz tamanho
    
    tflite_model = converter.convert()
    return tflite_model
```

### 3.2 Modelo de Busca Fuzzy (ACS-220)

```typescript
// Implementação de busca fuzzy otimizada
export class FuzzySearchEngine {
  private fuzzyset: FuzzySet;
  private levenshtein: LevenshteinDistance;
  
  constructor(dataset: string[]) {
    this.fuzzyset = FuzzySet(dataset);
    this.levenshtein = new LevenshteinDistance();
  }
  
  search(query: string, threshold: number = 0.6): SearchResult[] {
    // Normalizar query
    const normalizedQuery = this.normalizeText(query);
    
    // Busca fuzzy
    const fuzzyResults = this.fuzzyset.get(normalizedQuery, null, threshold);
    
    // Aplicar Levenshtein para ranking
    const rankedResults = fuzzyResults
      .map(result => ({
        text: result[1],
        score: result[0],
        distance: this.levenshtein.distance(normalizedQuery, result[1])
      }))
      .sort((a, b) => b.score - a.score);
    
    return rankedResults;
  }
  
  private normalizeText(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9\s]/g, '') // Remove caracteres especiais
      .trim();
  }
}
```

### 3.3 Otimizador de Rotas (ACS-219)

```typescript
// Algoritmo de otimização de rotas offline
export class RouteOptimizer {
  
  optimizeRoute(visits: Visit[], startLocation: Location): OptimizedRoute {
    // Implementação do algoritmo de vizinho mais próximo otimizado
    const optimized = this.nearestNeighborTSP(visits, startLocation);
    
    return {
      route: optimized,
      totalDistance: this.calculateTotalDistance(optimized),
      estimatedTime: this.estimateTime(optimized),
      fuelSaving: this.calculateFuelSaving(visits, optimized)
    };
  }
  
  private nearestNeighborTSP(visits: Visit[], start: Location): Visit[] {
    const unvisited = [...visits];
    const route: Visit[] = [];
    let current = start;
    
    while (unvisited.length > 0) {
      const nearest = this.findNearest(current, unvisited);
      route.push(nearest);
      current = nearest.location;
      unvisited.splice(unvisited.indexOf(nearest), 1);
    }
    
    return route;
  }
  
  private findNearest(location: Location, visits: Visit[]): Visit {
    return visits.reduce((nearest, visit) => {
      const currentDistance = this.calculateDistance(location, visit.location);
      const nearestDistance = this.calculateDistance(location, nearest.location);
      
      return currentDistance < nearestDistance ? visit : nearest;
    });
  }
}
```

## 4. Configurações de Performance

### 4.1 Otimizações React Native

```typescript
// metro.config.js - Otimizações de bundle
module.exports = {
  transformer: {
    minifierConfig: {
      keep_classnames: true,
      keep_fnames: true,
      mangle: {
        keep_classnames: true,
        keep_fnames: true,
      },
    },
  },
  resolver: {
    alias: {
      '@': './src',
    },
  },
};

// android/app/build.gradle - Configurações de build
android {
  compileSdkVersion 34
  
  defaultConfig {
    minSdkVersion 19  // Android 4.4
    targetSdkVersion 34
    ndk {
      abiFilters "armeabi-v7a", "x86", "arm64-v8a", "x86_64"
    }
  }
  
  buildTypes {
    release {
      minifyEnabled true
      proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
      signingConfig signingConfigs.release
    }
  }
}
```

### 4.2 Configurações de Memória

```typescript
// Configurações para dispositivos de 1GB RAM
export const MemoryConfig = {
  // Tamanho máximo do cache
  MAX_CACHE_SIZE: 50 * 1024 * 1024, // 50MB
  
  // Limite de registros em memória
  MAX_RECORDS_IN_MEMORY: 1000,
  
  // Intervalo de limpeza de cache
  CACHE_CLEANUP_INTERVAL: 5 * 60 * 1000, // 5 minutos
  
  // Tamanho máximo de imagens
  MAX_IMAGE_SIZE: 2 * 1024 * 1024, // 2MB
  
  // Configurações de paginação
  PAGE_SIZE: 50,
  
  // Limite de threads para IA
  MAX_AI_THREADS: 2
};

// Hook para gerenciamento de memória
export const useMemoryManager = () => {
  useEffect(() => {
    const cleanup = setInterval(() => {
      // Limpeza automática de cache
      CacheManager.cleanup();
      
      // Força garbage collection (Android)
      if (Platform.OS === 'android') {
        global.gc && global.gc();
      }
    }, MemoryConfig.CACHE_CLEANUP_INTERVAL);
    
    return () => clearInterval(cleanup);
  }, []);
};
```

## 5. Configurações de Segurança

### 5.1 Criptografia de Dados

```typescript
// Serviço de criptografia
export class EncryptionService {
  private static readonly ALGORITHM = 'AES-256-GCM';
  private static readonly KEY_LENGTH = 32;
  private static readonly IV_LENGTH = 16;
  
  static async generateKey(password: string, salt: string): Promise<string> {
    return CryptoJS.PBKDF2(password, salt, {
      keySize: this.KEY_LENGTH / 4,
      iterations: 10000
    }).toString();
  }
  
  static async encrypt(data: string, key: string): Promise<EncryptedData> {
    const iv = CryptoJS.lib.WordArray.random(this.IV_LENGTH);
    const encrypted = CryptoJS.AES.encrypt(data, key, { iv });
    
    return {
      encrypted: encrypted.toString(),
      iv: iv.toString(),
      tag: encrypted.tag?.toString() || ''
    };
  }
  
  static async decrypt(encryptedData: EncryptedData, key: string): Promise<string> {
    const decrypted = CryptoJS.AES.decrypt(encryptedData.encrypted, key, {
      iv: CryptoJS.enc.Hex.parse(encryptedData.iv)
    });
    
    return decrypted.toString(CryptoJS.enc.Utf8);
  }
}
```

### 5.2 Configurações de Segurança do Banco

```typescript
// Configuração SQLCipher
export const DatabaseConfig = {
  name: 'acs_mobile.db',
  location: 'default',
  createFromLocation: '~www/acs_mobile.db',
  encryption: true,
  key: 'user_derived_key', // Derivada do CPF + senha
  
  // Configurações de segurança
  settings: {
    'PRAGMA cipher_page_size': 4096,
    'PRAGMA kdf_iter': 64000,
    'PRAGMA cipher_hmac_algorithm': 'HMAC_SHA512',
    'PRAGMA cipher_kdf_algorithm': 'PBKDF2_HMAC_SHA512'
  }
};
```

## 6. Configurações de CI/CD

### 6.1 GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test:ci
      
      - name: Run E2E tests
        run: npm run test:e2e
      
      - name: Security audit
        run: npm audit --audit-level high

  build-android:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'
      
      - name: Setup Android SDK
        uses: android-actions/setup-android@v2
      
      - name: Build release APK
        run: |
          cd android
          ./gradlew assembleRelease
      
      - name: Upload APK
        uses: actions/upload-artifact@v4
        with:
          name: app-release.apk
          path: android/app/build/outputs/apk/release/
```

### 6.2 Configuração de CodePush

```typescript
// CodePush para atualizações OTA
import CodePush from 'react-native-code-push';

const CodePushOptions = {
  checkFrequency: CodePush.CheckFrequency.ON_APP_RESUME,
  installMode: CodePush.InstallMode.ON_NEXT_RESUME,
  minimumBackgroundDuration: 60000, // 1 minuto
  updateDialog: {
    title: 'Atualização Disponível',
    optionalUpdateMessage: 'Uma nova versão está disponível. Deseja atualizar?',
    optionalIgnoreButtonLabel: 'Mais tarde',
    optionalInstallButtonLabel: 'Atualizar'
  }
};

export default CodePush(CodePushOptions)(App);
```

## 7. Monitoramento e Analytics

### 7.1 Configuração de Analytics

```typescript
// Analytics offline com sync posterior
export class AnalyticsService {
  private events: AnalyticsEvent[] = [];
  
  track(event: string, properties?: Record<string, any>) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      properties,
      timestamp: Date.now(),
      userId: this.getCurrentUserId(),
      sessionId: this.getSessionId()
    };
    
    this.events.push(analyticsEvent);
    this.persistEvents();
    
    // Sync quando conectado
    if (this.isConnected()) {
      this.syncEvents();
    }
  }
  
  private async syncEvents() {
    try {
      await this.sendEventsToServer(this.events);
      this.clearPersistedEvents();
    } catch (error) {
      console.warn('Failed to sync analytics:', error);
    }
  }
}
```

### 7.2 Crash Reporting

```typescript
// Configuração de crash reporting
import crashlytics from '@react-native-firebase/crashlytics';

export class CrashReporting {
  static initialize() {
    // Ativar crash reporting apenas em produção
    crashlytics().setCrashlyticsCollectionEnabled(__DEV__ === false);
  }
  
  static recordError(error: Error, context?: string) {
    if (__DEV__) {
      console.error(error);
      return;
    }
    
    crashlytics().recordError(error);
    
    if (context) {
      crashlytics().setContext(context, {
        timestamp: new Date().toISOString(),
        userAgent: 'ACS-Mobile'
      });
    }
  }
  
  static setUserContext(userId: string, properties: Record<string, any>) {
    crashlytics().setUserId(userId);
    crashlytics().setAttributes(properties);
  }
}
```

## 8. Considerações Finais

### 8.1 Compatibilidade Android 4.4+
- **Minimum SDK**: 19 (Android 4.4)
- **Target SDK**: 34 (Android 14)
- **Support Library**: AndroidX
- **JavaScript Engine**: Hermes (melhor performance)

### 8.2 Otimizações Específicas
- **Bundle Size**: <50MB total
- **Cold Start**: <3 segundos
- **Memory Usage**: <200MB
- **Battery Optimization**: Background tasks otimizados

### 8.3 Fallbacks e Graceful Degradation
- IA offline com fallbacks manuais
- Sync queue robusta com retry exponential
- Cache inteligente para dados críticos
- Interface responsiva para diferentes tamanhos de tela

Esta stack tecnológica está otimizada para os requisitos específicos do ACS Mobile, considerando limitações de hardware, necessidade de operação offline e integração com sistemas existentes.
