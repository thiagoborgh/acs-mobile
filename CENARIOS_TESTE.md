# Cenários de Teste - ACS Mobile MVP

## 1. Estratégia Geral de Testes

### 1.1 Tipos de Testes
- **Testes Unitários**: Funções e componentes isolados
- **Testes de Integração**: Fluxos entre módulos
- **Testes E2E**: Jornadas completas do usuário
- **Testes de Performance**: Dispositivos de 1GB RAM
- **Testes de Usabilidade**: Validação com ACS reais
- **Testes de Segurança**: Criptografia e proteção de dados
- **Testes de Sincronização**: Cenários offline/online

### 1.2 Ambientes de Teste
- **Desenvolvimento**: Emuladores locais
- **Staging**: Dispositivos físicos variados
- **Beta**: Dispositivos reais dos ACS
- **Produção**: Monitoramento contínuo

## 2. Testes de Usabilidade

### 2.1 Teste de Cadastro de Cidadão (ACS-201)

#### Cenário: Cadastro Completo em 3 Etapas
```
Pré-condições:
- ACS logado no sistema
- Dispositivo com conexão instável
- Memória disponível: ~800MB

Passos:
1. Navegar para "Novo Cadastro"
2. Etapa 1 - Identificação:
   - Inserir CPF: 123.456.789-00
   - Inserir nome: "Maria Silva Santos"
   - Inserir CNS: 123456789012345
3. Etapa 2 - Sociodemográficas:
   - Selecionar data de nascimento
   - Inserir telefone: (11) 99999-9999
   - Selecionar sexo: Feminino
4. Etapa 3 - Saúde:
   - Marcar condições de saúde
   - Inserir observações
5. Finalizar cadastro

Resultados Esperados:
- Tempo total: < 2 minutos
- Validações em tempo real funcionando
- Dados salvos offline
- Interface responsiva e intuitiva
- Confirmação visual de sucesso

Métricas:
- Tempo médio: 90 segundos
- Taxa de abandono: < 5%
- Erros de validação: < 2 por cadastro
- Satisfação do usuário: > 4.5/5
```

#### Variações do Teste
```
Variação 1 - CPF Inválido:
- Inserir CPF inválido
- Sistema deve mostrar erro imediatamente
- Sugerir correção automática

Variação 2 - Duplicata:
- Inserir CPF já cadastrado
- Sistema deve alertar sobre duplicata
- Oferecer opção de atualizar cadastro existente

Variação 3 - Sem Conexão:
- Executar cadastro offline
- Verificar persistência local
- Validar sincronização posterior
```

### 2.2 Teste de Visita Domiciliar (ACS-207, ACS-208, ACS-209)

#### Cenário: Registro de Visita Rápida
```
Pré-condições:
- ACS em campo, sem internet
- Lista de visitas pendentes carregada
- GPS ativo

Passos:
1. Abrir "Visitas Pendentes"
2. Selecionar cidadão da lista
3. Clicar em "Registrar Visita"
4. Selecionar motivo da visita (2 cliques)
5. Adicionar observação (opcional)
6. Confirmar registro

Resultados Esperados:
- Fluxo em 2-3 cliques máximo
- Registro salvo offline
- Timestamp automático
- Localização capturada
- Retorno à lista de pendências

Métricas:
- Tempo médio: < 30 segundos
- Cliques necessários: ≤ 3
- Taxa de erro: < 1%
- Satisfação: > 4.7/5
```

### 2.3 Teste de Busca Unificada (ACS-214, ACS-220)

#### Cenário: Busca com Tolerância a Erros
```
Pré-condições:
- Base de dados com 1000+ cidadãos
- Busca offline ativa

Casos de Teste:
1. Busca por CPF exato: "12345678900"
2. Busca por nome com erro: "Maria Silve" (Silva)
3. Busca por CNS parcial: "123456"
4. Busca por nome comum: "José"
5. Busca com acentos: "João" vs "Joao"

Resultados Esperados:
- Resultados em < 1 segundo
- Correções automáticas sugeridas
- Ordenação por relevância
- Destacar termos encontrados
- Máximo 10 resultados por página

Métricas:
- Tempo de resposta: < 500ms
- Precisão: > 95%
- Revocação: > 90%
- Sugestões corretas: > 80%
```

### 2.4 Teste de Relatórios Dinâmicos (ACS-211)

#### Cenário: Geração de Relatório Mensal
```
Pré-condições:
- Usuário com perfil de gestor
- Dados de 30 dias no sistema
- Filtros configurados

Passos:
1. Acessar "Relatórios"
2. Selecionar período: "Último mês"
3. Aplicar filtro: "Microárea 01"
4. Selecionar indicadores desejados
5. Gerar relatório
6. Exportar em PDF

Resultados Esperados:
- Geração em < 10 segundos
- Dados precisos e atualizados
- PDF bem formatado
- Gráficos informativos
- Opção de compartilhamento

Métricas:
- Tempo de geração: < 8 segundos
- Tamanho do PDF: < 5MB
- Precisão dos dados: 100%
- Taxa de sucesso de exportação: > 98%
```

## 3. Testes de Performance

### 3.1 Testes em Dispositivos de 1GB RAM

#### Cenário: Operação com Memória Limitada
```
Dispositivos de Teste:
- Samsung Galaxy J1 (1GB RAM, Android 4.4)
- Motorola Moto E (1GB RAM, Android 5.1)
- LG K4 (1GB RAM, Android 6.0)
- Emulador Android 4.4 (1GB RAM)

Testes de Stress:
1. Abrir app com 500+ cadastros carregados
2. Navegar entre todas as telas
3. Executar busca com 1000 resultados
4. Gerar relatório com 6 meses de dados
5. Executar sincronização com 100+ registros
6. Manter app em background por 2 horas

Métricas de Performance:
- Tempo de inicialização: < 5 segundos
- Uso de memória: < 400MB
- Tempo de resposta UI: < 200ms
- Taxa de crashes: < 0.1%
- Consumo de bateria: < 5% por hora
```

#### Monitoramento Contínuo
```typescript
// Configuração de monitoramento de performance
export const PerformanceMonitor = {
  // Métricas de memória
  memoryThresholds: {
    warning: 300 * 1024 * 1024,  // 300MB
    critical: 400 * 1024 * 1024  // 400MB
  },
  
  // Métricas de resposta
  responseTimeThresholds: {
    ui: 200,      // 200ms para UI
    search: 1000, // 1s para busca
    sync: 5000    // 5s para sync
  },
  
  // Monitoramento de CPU
  cpuThresholds: {
    sustained: 70, // 70% por mais de 10s
    peak: 90       // 90% instantâneo
  }
};
```

### 3.2 Testes de Sincronização

#### Cenário: Sincronização Robusta
```
Condições de Rede:
- WiFi estável (100 Mbps)
- 4G instável (velocidade variável)
- 3G lento (1 Mbps)
- Conexão intermitente (on/off a cada 30s)
- Sem conexão (offline completo)

Volumes de Dados:
- 10 registros novos
- 100 registros atualizados
- 1000 registros para sincronizar
- 50 imagens (2MB cada)
- Conflitos de dados simultâneos

Cenários de Teste:
1. Sync completo inicial (dados clean)
2. Sync incremental (apenas mudanças)
3. Sync com conflitos (resolução automática)
4. Sync interrompido (recovery)
5. Sync com falha de rede (retry)

Resultados Esperados:
- Sync básico: < 2 minutos
- Retry automático em falhas
- Preservação de dados locais
- Resolução inteligente de conflitos
- Progress feedback visual

Métricas:
- Taxa de sucesso: > 98%
- Tempo médio (100 registros): < 90s
- Recovery após interrupção: < 30s
- Integridade de dados: 100%
```

### 3.3 Testes de IA Offline

#### Cenário: Validação de Cadastros (ACS-221)
```
Datasets de Teste:
- 1000 cadastros válidos
- 200 cadastros com erros conhecidos
- 100 cadastros com inconsistências sutis
- 50 cadastros com dados faltantes

Testes de Precisão:
1. Validação de CPF/CNS
2. Detecção de endereços inválidos
3. Identificação de duplicatas
4. Validação de datas
5. Consistência de dados familiares

Métricas de IA:
- Precision: > 95%
- Recall: > 90%
- F1-Score: > 92%
- Tempo de inferência: < 500ms
- Falsos positivos: < 5%
```

#### Cenário: Busca Inteligente (ACS-220)
```
Casos de Teste:
1. "Maria Silva" → encontrar "Maria da Silva Santos"
2. "12345" → encontrar CPF "123.456.789-00"
3. "Joao" → encontrar "João", "Johana", "Jonas"
4. "Rua das Flores" → endereços similares
5. Busca com múltiplos erros de digitação

Avaliação:
- Relevância dos resultados
- Tempo de resposta
- Qualidade das sugestões
- Cobertura da busca
- Experiência do usuário

Métricas:
- Tempo de resposta: < 300ms
- Relevância (NDCG): > 0.85
- Cobertura: > 95%
- Satisfação do usuário: > 4.5/5
```

## 4. Testes de Segurança

### 4.1 Testes de Criptografia

#### Cenário: Proteção de Dados Sensíveis
```
Dados de Teste:
- CPFs de teste
- CNS fictícios
- Endereços simulados
- Dados de saúde mock

Testes de Segurança:
1. Criptografia em repouso (SQLCipher)
2. Criptografia em trânsito (TLS 1.3)
3. Derivação de chaves (PBKDF2)
4. Integridade dos dados (HMAC)
5. Proteção contra ataques de força bruta

Verificações:
- Dados não legíveis sem chave
- Chaves não armazenadas em plain text
- Salt único por usuário
- Rotação de chaves
- Auditoria de acesso

Ferramentas:
- OWASP ZAP para testes de penetração
- SQLCipher test suite
- Custom security test framework
```

### 4.2 Testes de Privacidade

#### Cenário: Conformidade LGPD
```
Requisitos Testados:
1. Consentimento explícito para coleta
2. Direito ao esquecimento
3. Portabilidade de dados
4. Minimização de dados coletados
5. Transparência no processamento

Validações:
- Logs de consentimento
- Funcionalidade de exclusão
- Anonimização de dados
- Controles de acesso
- Auditoria de uso
```

## 5. Testes de Integração

### 5.1 Integração com PEC

#### Cenário: Sincronização com Prontuário
```
Ambiente de Teste:
- Mock server do PEC
- Dados de teste padronizados
- Simulação de diferentes versões da API

Casos de Teste:
1. Sincronização de cadastro novo
2. Atualização de cadastro existente
3. Resolução de conflitos
4. Falha de comunicação
5. Timeout de conexão

Validações:
- Mapeamento correto de campos
- Preservação de dados durante falhas
- Logs de auditoria
- Compatibilidade de versões
```

### 5.2 Integração com Saúde Simples

#### Cenário: Exportação de Relatórios
```
Formatos de Teste:
- XML padronizado e-SUS
- JSON para APIs REST
- CSV para importação manual
- PDF para visualização

Validações:
- Conformidade com padrões e-SUS
- Integridade dos dados exportados
- Compressão eficiente
- Assinatura digital
```

## 6. Testes de Acessibilidade

### 6.1 Conformidade com WCAG 2.1

#### Cenário: Usabilidade Universal
```
Testes de Acessibilidade:
1. Navegação por voz (TalkBack)
2. Suporte a texto grande
3. Contraste de cores adequado
4. Navegação por teclado
5. Suporte a leitores de tela

Ferramentas:
- Android Accessibility Scanner
- Axe for React Native
- Manual testing com TalkBack
- Color contrast analyzers

Métricas:
- Conformidade WCAG: Nível AA
- Suporte a TalkBack: 100%
- Contraste mínimo: 4.5:1
- Tamanho mínimo de toque: 44dp
```

## 7. Cenários de Teste Automatizados

### 7.1 Testes E2E com Detox

```typescript
// Teste automatizado de cadastro completo
describe('Cadastro de Cidadão', () => {
  beforeEach(async () => {
    await device.reloadReactNative();
    await element(by.id('login-cpf')).typeText('12345678900');
    await element(by.id('login-password')).typeText('senha123');
    await element(by.id('login-button')).tap();
  });

  it('deve completar cadastro em 3 etapas', async () => {
    // Navegar para cadastro
    await element(by.id('novo-cadastro-button')).tap();
    
    // Etapa 1: Identificação
    await element(by.id('cpf-input')).typeText('98765432100');
    await element(by.id('nome-input')).typeText('João da Silva');
    await element(by.id('proximo-button')).tap();
    
    // Etapa 2: Sociodemográficas
    await element(by.id('telefone-input')).typeText('11999999999');
    await element(by.id('sexo-masculino')).tap();
    await element(by.id('proximo-button')).tap();
    
    // Etapa 3: Saúde
    await element(by.id('hipertensao-checkbox')).tap();
    await element(by.id('finalizar-button')).tap();
    
    // Verificar sucesso
    await expect(element(by.text('Cadastro realizado com sucesso!'))).toBeVisible();
    
    // Verificar redirecionamento
    await expect(element(by.id('dashboard'))).toBeVisible();
  });

  it('deve validar CPF inválido', async () => {
    await element(by.id('novo-cadastro-button')).tap();
    await element(by.id('cpf-input')).typeText('12345678901'); // CPF inválido
    
    await expect(element(by.text('CPF inválido'))).toBeVisible();
    await expect(element(by.id('proximo-button'))).toHaveLabel('Desabilitado');
  });
});
```

### 7.2 Testes de Performance Automatizados

```typescript
// Teste de performance de busca
describe('Performance de Busca', () => {
  it('deve retornar resultados em menos de 1 segundo', async () => {
    const startTime = Date.now();
    
    await element(by.id('search-input')).typeText('Maria');
    await waitFor(element(by.id('search-results'))).toBeVisible().withTimeout(1000);
    
    const endTime = Date.now();
    const searchTime = endTime - startTime;
    
    expect(searchTime).toBeLessThan(1000);
  });
  
  it('deve manter uso de memória abaixo de 400MB', async () => {
    // Carregar muitos dados
    for (let i = 0; i < 100; i++) {
      await element(by.id('load-more-button')).tap();
    }
    
    const memoryUsage = await device.getMemoryUsage();
    expect(memoryUsage.totalMemory).toBeLessThan(400 * 1024 * 1024);
  });
});
```

## 8. Critérios de Aceitação dos Testes

### 8.1 Métricas Mínimas para Release

```typescript
interface QualityGates {
  // Cobertura de código
  unitTestCoverage: 80;        // 80% mínimo
  integrationTestCoverage: 70; // 70% mínimo
  e2eTestCoverage: 90;        // 90% de fluxos críticos
  
  // Performance
  coldStartTime: 5000;         // 5s máximo
  searchResponseTime: 1000;    // 1s máximo
  syncTime: 120000;           // 2min máximo
  memoryUsage: 400 * 1024 * 1024; // 400MB máximo
  
  // Qualidade
  bugDensity: 2;              // <2 bugs/KLOC
  criticalBugs: 0;            // Zero bugs críticos
  securityIssues: 0;          // Zero issues de segurança
  
  // Usabilidade
  userSatisfaction: 4.5;      // >4.5/5 em testes
  taskCompletionRate: 95;     // >95% de conclusão
  errorRate: 1;               // <1% de erro em tarefas
  
  // Compatibilidade
  deviceCompatibility: 95;    // >95% dos dispositivos alvo
  androidVersions: ['4.4', '5.0', '6.0', '7.0', '8.0', '9.0', '10.0', '11.0', '12.0', '13.0', '14.0'];
}
```

### 8.2 Processo de Validação

```
1. Execução Automática (CI/CD):
   - Testes unitários em cada commit
   - Testes de integração em cada PR
   - Testes E2E em releases

2. Validação Manual:
   - Testes de usabilidade semanais
   - Testes de performance em dispositivos reais
   - Validação de segurança mensal

3. Critérios de Bloqueio:
   - Bugs críticos não resolvidos
   - Performance abaixo dos SLAs
   - Falhas de segurança
   - Cobertura de testes insuficiente

4. Aprovação para Release:
   - Todas as métricas dentro dos limites
   - Validação por stakeholders
   - Testes beta concluídos com sucesso
   - Documentação atualizada
```

Este plano de testes garante que o ACS Mobile MVP atenda a todos os requisitos de qualidade, performance e usabilidade necessários para o sucesso do lançamento.
