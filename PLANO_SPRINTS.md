# Plano de Sprints e Cronograma - ACS Mobile MVP

## 1. Metodologia Ágil

### 1.1 Framework: Scrum Adaptado
- **Sprint Duration**: 2 semanas
- **Team Size**: 6-8 desenvolvedores
- **Release Cycle**: Incremental com deploy contínuo
- **Retrospectivas**: A cada sprint com foco em melhorias

### 1.2 Papéis e Responsabilidades
- **Product Owner**: Representante dos ACS e gestores
- **Scrum Master**: Facilitador e removedor de impedimentos
- **Dev Team**: 2 Frontend, 2 Backend, 1 AI/ML, 1 QA, 1 UX/UI, 1 DevOps

## 2. Cronograma Geral (Agosto 2025 - Fevereiro 2026)

```
Agosto 2025:
├── Sprint 0 (01-15/08): Setup + Workshops
├── Sprint 1 (16-31/08): Fundação + Login

Setembro 2025:
├── Sprint 2 (01-15/09): Cadastro Básico
├── Sprint 3 (16-30/09): Cadastro Avançado + IA

Outubro 2025:
├── Sprint 4 (01-15/10): Visitas Domiciliares
├── Sprint 5 (16-31/10): Busca + Sincronização

Novembro 2025:
├── Sprint 6 (01-15/11): Relatórios + Dashboard
├── Sprint 7 (16-30/11): IA Avançada + Otimizações

Dezembro 2025:
├── Sprint 8 (01-15/12): Testes Alpha + Correções
├── Sprint 9 (16-31/12): Polimento + Segurança

Janeiro 2026:
├── Sprint 10 (01-15/01): Testes Beta + Feedback
├── Sprint 11 (16-31/01): Ajustes + Performance

Fevereiro 2026:
├── Sprint 12 (01-15/02): Release Candidate
└── Lançamento MVP (16/02/2026)
```

## 3. Detalhamento por Sprint

### Sprint 0: Setup e Workshops (01-15 Agosto 2025)

#### Objetivos
- Configurar ambiente de desenvolvimento
- Realizar workshops com stakeholders
- Definir padrões e convenções
- Criar protótipos iniciais no Figma

#### User Stories / Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| SETUP-01 | Configurar repositórios Git e CI/CD | 8 | DevOps |
| SETUP-02 | Configurar ambiente React Native | 5 | Frontend |
| SETUP-03 | Configurar banco SQLite + SQLCipher | 8 | Backend |
| SETUP-04 | Workshop com ACS (requisitos) | 5 | PO/UX |
| SETUP-05 | Workshop com gestores (relatórios) | 5 | PO/UX |
| SETUP-06 | Protótipo Figma - Fluxos principais | 13 | UX/UI |
| SETUP-07 | Definir padrões de código e testes | 3 | Tech Lead |

**Total Sprint Points**: 47
**Capacidade da Equipe**: 50 points/sprint

#### Deliverables
- [ ] Ambiente de desenvolvimento configurado
- [ ] Protótipos Figma aprovados
- [ ] Documentação de padrões
- [ ] Feedback dos workshops documentado

---

### Sprint 1: Fundação + Login (16-31 Agosto 2025)

#### Objetivos
- Implementar arquitetura base
- Desenvolver sistema de autenticação (ACS-216)
- Configurar navegação e tema
- Implementar criptografia básica

#### User Stories
| ID | User Story | Acceptance Criteria | Story Points |
|----|------------|-------------------|--------------|
| ACS-216 | Como ACS, quero fazer login com CPF/senha | - Login com validação CPF<br>- Recuperação de senha<br>- Armazenamento seguro de token | 8 |
| ARCH-01 | Como desenvolvedor, quero arquitetura modular | - Redux configurado<br>- Navegação React Navigation<br>- Estrutura de pastas definida | 13 |
| SEC-01 | Como usuário, quero dados seguros | - SQLCipher implementado<br>- Criptografia AES-256<br>- Validação de integridade | 8 |

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-01 | Configurar Redux + Redux Saga | 5 | Frontend |
| TECH-02 | Implementar React Navigation | 3 | Frontend |
| TECH-03 | Configurar React Native Paper | 3 | Frontend |
| TECH-04 | Implementar AuthService | 8 | Backend |
| TECH-05 | Configurar SQLCipher | 5 | Backend |
| TECH-06 | Implementar SecurityService | 8 | Backend |
| TECH-07 | Tela de Login + Recuperação | 8 | Frontend |
| TECH-08 | Testes unitários Auth | 5 | QA |

**Total Sprint Points**: 53
**Ajuste**: Remover 3 points de tarefas não críticas

#### Deliverables
- [ ] Tela de login funcional
- [ ] Sistema de autenticação seguro
- [ ] Arquitetura base implementada
- [ ] Testes unitários > 80% cobertura

---

### Sprint 2: Cadastro Básico (01-15 Setembro 2025)

#### Objetivos
- Implementar cadastro simplificado em 3 etapas (ACS-201, ACS-217)
- Validações básicas de CPF/CNS
- Persistência local de dados
- Interface intuitiva e responsiva

#### User Stories
| ID | User Story | Acceptance Criteria | Story Points |
|----|------------|-------------------|--------------|
| ACS-201 | Como ACS, quero cadastrar cidadão em 3 etapas | - Etapa 1: Identificação (CPF, nome)<br>- Etapa 2: Sociodemográficas<br>- Etapa 3: Saúde<br>- Validação em tempo real | 21 |
| ACS-217 | Como ACS, quero cadastrar domicílio | - Formulário de endereço<br>- Validação de CEP<br>- Associação com microárea | 13 |

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-09 | Modelo de dados Cidadão | 5 | Backend |
| TECH-10 | Modelo de dados Domicílio | 3 | Backend |
| TECH-11 | CadastroService implementação | 8 | Backend |
| TECH-12 | Validadores CPF/CNS/CEP | 5 | Backend |
| TECH-13 | Telas de cadastro (3 etapas) | 13 | Frontend |
| TECH-14 | Componentes de formulário | 8 | Frontend |
| TECH-15 | Navegação entre etapas | 5 | Frontend |
| TECH-16 | Persistência SQLite | 5 | Backend |
| TECH-17 | Testes E2E cadastro | 8 | QA |

**Total Sprint Points**: 73
**Ajuste**: Dividir em tarefas menores e priorizar core features

#### Deliverables
- [ ] Cadastro de cidadão em 3 etapas
- [ ] Cadastro de domicílio
- [ ] Validações implementadas
- [ ] Dados persistidos localmente

---

### Sprint 3: Cadastro Avançado + IA Básica (16-30 Setembro 2025)

#### Objetivos
- Implementar validação de cadastros com IA (ACS-221)
- Assistente de preenchimento básico (ACS-222)
- Salvar rascunhos
- Melhorar UX com sugestões

#### User Stories
| ID | User Story | Acceptance Criteria | Story Points |
|----|------------|-------------------|--------------|
| ACS-221 | Como ACS, quero validação automática de inconsistências | - Detecção de CPF inválido<br>- Validação de endereço<br>- Alertas de duplicatas | 13 |
| ACS-222 | Como ACS, quero sugestões de preenchimento | - Auto-complete de campos<br>- Sugestões baseadas em contexto<br>- Histórico de valores | 8 |

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-18 | ValidationAI service | 13 | AI/ML |
| TECH-19 | FormAssistantAI service | 8 | AI/ML |
| TECH-20 | Algoritmos de validação offline | 8 | AI/ML |
| TECH-21 | Sistema de sugestões | 5 | Backend |
| TECH-22 | Interface de alertas | 5 | Frontend |
| TECH-23 | Auto-complete components | 8 | Frontend |
| TECH-24 | Salvar/carregar rascunhos | 5 | Backend |
| TECH-25 | Testes IA validação | 8 | QA |

**Total Sprint Points**: 73
**Ajuste**: Focar em validações essenciais primeiro

#### Deliverables
- [ ] Validação automática de cadastros
- [ ] Sugestões de preenchimento
- [ ] Sistema de rascunhos
- [ ] Alertas de inconsistências

---

### Sprint 4: Visitas Domiciliares (01-15 Outubro 2025)

#### Objetivos
- Implementar registro de visitas (ACS-207, ACS-208, ACS-209)
- Interface de 2-3 cliques
- Diferentes tipos de visita
- Funcionamento offline completo

#### User Stories
| ID | User Story | Acceptance Criteria | Story Points |
|----|------------|-------------------|--------------|
| ACS-207 | Como ACS, quero registrar visita a cidadão | - Busca rápida de cidadão<br>- Registro em 2-3 cliques<br>- Motivos pré-definidos | 13 |
| ACS-208 | Como ACS, quero registrar visita a família | - Seleção de família<br>- Registro coletivo<br>- Observações específicas | 8 |
| ACS-209 | Como ACS, quero registrar visita a imóvel | - Identificação de imóvel<br>- Registro de condições<br>- Fotos opcionais | 8 |

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-26 | Modelo de dados Visita | 5 | Backend |
| TECH-27 | VisitaService implementação | 8 | Backend |
| TECH-28 | Tela de seleção de visita | 5 | Frontend |
| TECH-29 | Formulário rápido de visita | 8 | Frontend |
| TECH-30 | Busca rápida de pessoas | 5 | Frontend |
| TECH-31 | Sistema de motivos pré-definidos | 3 | Backend |
| TECH-32 | Interface de captura de foto | 5 | Frontend |
| TECH-33 | Validação offline de visitas | 5 | Backend |
| TECH-34 | Testes E2E visitas | 8 | QA |

**Total Sprint Points**: 65

#### Deliverables
- [ ] Registro de visitas a cidadãos
- [ ] Registro de visitas a famílias
- [ ] Registro de visitas a imóveis
- [ ] Interface de 2-3 cliques

---

### Sprint 5: Busca + Sincronização (16-31 Outubro 2025)

#### Objetivos
- Implementar busca unificada (ACS-214, ACS-220)
- Sistema de sincronização offline-online (ACS-213, ACS-223)
- Busca inteligente com correção de erros
- Validação automática de sincronização

#### User Stories
| ID | User Story | Acceptance Criteria | Story Points |
|----|------------|-------------------|--------------|
| ACS-214 | Como ACS, quero busca unificada por CPF/CNS/nome | - Busca única em todos os dados<br>- Resultados ordenados por relevância<br>- Busca rápida (<1s) | 8 |
| ACS-220 | Como ACS, quero busca tolerante a erros | - Correção de digitação<br>- Sugestões alternativas<br>- Busca fonética | 13 |
| ACS-213 | Como ACS, quero sincronização automática | - Sync em background<br>- Controle de conflitos<br>- Status de sincronização | 21 |
| ACS-223 | Como sistema, quero verificação automática de sync | - Validação de integridade<br>- Detecção de inconsistências<br>- Relatório de erros | 8 |

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-35 | BuscaService implementação | 8 | Backend |
| TECH-36 | SearchAI com FuzzySet | 13 | AI/ML |
| TECH-37 | SyncService implementação | 21 | Backend |
| TECH-38 | Queue system para sync | 8 | Backend |
| TECH-39 | Interface de busca unificada | 8 | Frontend |
| TECH-40 | Componente de sync status | 5 | Frontend |
| TECH-41 | Algoritmo de correção de texto | 8 | AI/ML |
| TECH-42 | Testes de sincronização | 13 | QA |

**Total Sprint Points**: 92
**Ajuste**: Dividir sincronização em MVP básico

#### Deliverables
- [ ] Busca unificada funcional
- [ ] Busca inteligente com correções
- [ ] Sincronização offline-online
- [ ] Validação automática de dados

---

### Sprint 6: Relatórios + Dashboard (01-15 Novembro 2025)

#### Objetivos
- Implementar relatórios dinâmicos (ACS-211)
- Dashboard com indicadores principais
- Exportação PDF/CSV
- Filtros avançados

#### User Stories
| ID | User Story | Acceptance Criteria | Story Points |
|----|------------|-------------------|--------------|
| ACS-211 | Como gestor, quero relatórios dinâmicos | - Filtros por microárea, idade, condições<br>- Geração <10s<br>- Export PDF/CSV | 21 |
| DASH-01 | Como ACS, quero dashboard informativo | - Visitas pendentes<br>- Estatísticas do mês<br>- Indicadores de produtividade | 13 |

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-43 | RelatorioService implementação | 13 | Backend |
| TECH-44 | Sistema de filtros dinâmicos | 8 | Backend |
| TECH-45 | Gerador de PDF | 8 | Backend |
| TECH-46 | Exportador CSV | 5 | Backend |
| TECH-47 | Tela de relatórios | 13 | Frontend |
| TECH-48 | Dashboard principal | 8 | Frontend |
| TECH-49 | Componentes de gráficos | 8 | Frontend |
| TECH-50 | Cache de relatórios | 5 | Backend |
| TECH-51 | Testes de performance | 8 | QA |

**Total Sprint Points**: 89
**Ajuste**: Priorizar relatórios essenciais

#### Deliverables
- [ ] Relatórios dinâmicos com filtros
- [ ] Dashboard informativo
- [ ] Exportação PDF/CSV
- [ ] Performance <10s

---

### Sprint 7: IA Avançada + Otimizações (16-30 Novembro 2025)

#### Objetivos
- Implementar planejamento de visitas com IA (ACS-219)
- Notificações inteligentes (ACS-215)
- Otimizações de performance
- Preparação para testes alpha

#### User Stories
| ID | User Story | Acceptance Criteria | Story Points |
|----|------------|-------------------|--------------|
| ACS-219 | Como ACS, quero planejamento inteligente de visitas | - Roteiro otimizado por GPS<br>- Priorização automática<br>- Sugestões de horário | 21 |
| ACS-215 | Como ACS, quero notificações de visitas pendentes | - Lembretes automáticos<br>- Priorização por urgência<br>- Configuração personalizada | 8 |

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-52 | VisitPlanningAI implementação | 21 | AI/ML |
| TECH-53 | Algoritmo de otimização de rotas | 13 | AI/ML |
| TECH-54 | Sistema de notificações | 8 | Backend |
| TECH-55 | Integração com GPS | 5 | Frontend |
| TECH-56 | Otimização de memória | 8 | Backend |
| TECH-57 | Otimização de banco de dados | 5 | Backend |
| TECH-58 | Lazy loading avançado | 5 | Frontend |
| TECH-59 | Bundle optimization | 3 | DevOps |
| TECH-60 | Testes de performance em dispositivos 1GB | 13 | QA |

**Total Sprint Points**: 102
**Ajuste**: Focar em funcionalidades core da IA

#### Deliverables
- [ ] Planejamento inteligente de visitas
- [ ] Sistema de notificações
- [ ] Performance otimizada para 1GB RAM
- [ ] Preparação para alpha testing

---

### Sprint 8: Testes Alpha + Correções (01-15 Dezembro 2025)

#### Objetivos
- Realizar testes alpha com equipe interna
- Corrigir bugs críticos encontrados
- Melhorar estabilidade e performance
- Validar todos os fluxos principais

#### Activities
| ID | Atividade | Duração | Responsável |
|----|-----------|---------|-------------|
| ALPHA-01 | Testes funcionais completos | 3 dias | QA Team |
| ALPHA-02 | Testes de usabilidade | 2 dias | UX Team |
| ALPHA-03 | Testes de performance | 2 dias | QA + DevOps |
| ALPHA-04 | Testes de segurança | 2 dias | Security Team |
| ALPHA-05 | Correção de bugs críticos | 5 dias | Dev Team |
| ALPHA-06 | Validação de requisitos | 1 dia | PO |

#### Bug Fixing (Estimativa)
| Prioridade | Quantidade Estimada | Story Points |
|------------|-------------------|--------------|
| Críticos | 8-12 bugs | 40 points |
| Altos | 15-20 bugs | 30 points |
| Médios | 20-30 bugs | 20 points |

**Total Sprint Points**: 90

#### Deliverables
- [ ] Relatório de testes alpha
- [ ] Bugs críticos corrigidos
- [ ] Performance validada
- [ ] Segurança validada

---

### Sprint 9: Polimento + Segurança (16-31 Dezembro 2025)

#### Objetivos
- Polimento da interface e UX
- Reforço da segurança e criptografia
- Otimizações finais
- Preparação para beta

#### Technical Tasks
| ID | Descrição | Story Points | Responsável |
|----|-----------|--------------|-------------|
| TECH-61 | Auditoria de segurança | 13 | Security |
| TECH-62 | Melhorias de UX baseadas em feedback | 21 | UX/Frontend |
| TECH-63 | Otimização final de performance | 8 | Backend |
| TECH-64 | Documentação de usuário | 8 | Technical Writer |
| TECH-65 | Configuração de analytics | 5 | DevOps |
| TECH-66 | Testes de stress | 8 | QA |
| TECH-67 | Preparação para distribuição beta | 5 | DevOps |

**Total Sprint Points**: 68

#### Deliverables
- [ ] Interface polida e otimizada
- [ ] Segurança auditada e aprovada
- [ ] Documentação completa
- [ ] Preparação para beta testing

---

### Sprint 10: Testes Beta + Feedback (01-15 Janeiro 2026)

#### Objetivos
- Distribuir versão beta para ACS e gestores selecionados
- Coletar feedback estruturado
- Identificar melhorias finais
- Validar indicadores de sucesso

#### Activities
| ID | Atividade | Duração | Responsável |
|----|-----------|---------|-------------|
| BETA-01 | Seleção de beta testers | 1 dia | PO |
| BETA-02 | Distribuição da versão beta | 1 dia | DevOps |
| BETA-03 | Treinamento de beta testers | 2 dias | UX Team |
| BETA-04 | Coleta de feedback estruturado | 8 dias | PO + UX |
| BETA-05 | Análise de métricas de uso | 2 dias | Analytics |
| BETA-06 | Priorização de melhorias | 1 dia | PO |

#### Métricas de Sucesso a Validar
| Métrica | Meta | Status |
|---------|------|--------|
| Satisfação de usuários | >90% | A validar |
| Tempo de cadastro | <2 min | A validar |
| Taxa de adoção | >80% | A validar |
| Tempo de sincronização | <2 min | A validar |
| Geração de relatórios | <10s | A validar |

**Total Sprint Points**: 35 (foco em feedback)

#### Deliverables
- [ ] Feedback estruturado coletado
- [ ] Métricas de sucesso validadas
- [ ] Lista priorizada de melhorias
- [ ] Validação dos indicadores de negócio

---

### Sprint 11: Ajustes + Performance Final (16-31 Janeiro 2026)

#### Objetivos
- Implementar melhorias baseadas no feedback beta
- Otimizações finais de performance
- Testes finais de aceitação
- Preparação para release

#### Melhorias Estimadas (baseadas em feedback típico)
| Categoria | Story Points Estimados |
|-----------|----------------------|
| UX/UI Adjustments | 25 points |
| Performance Optimizations | 15 points |
| Bug Fixes | 20 points |
| Feature Enhancements | 15 points |
| Documentation Updates | 5 points |

**Total Sprint Points**: 80

#### Deliverables
- [ ] Melhorias implementadas
- [ ] Performance final otimizada
- [ ] Testes de aceitação aprovados
- [ ] Release candidate preparado

---

### Sprint 12: Release Candidate (01-15 Fevereiro 2026)

#### Objetivos
- Preparar versão final para lançamento
- Testes finais de produção
- Configuração de infraestrutura de produção
- Validação final de todos os requisitos

#### Activities
| ID | Atividade | Duração | Responsável |
|----|-----------|---------|-------------|
| RC-01 | Build final e assinatura | 1 dia | DevOps |
| RC-02 | Testes de produção | 3 dias | QA Team |
| RC-03 | Configuração de infraestrutura | 2 dias | DevOps |
| RC-04 | Validação final de requisitos | 2 dias | PO |
| RC-05 | Preparação de materiais de lançamento | 3 dias | Marketing |
| RC-06 | Treinamento da equipe de suporte | 2 dias | Support |
| RC-07 | Go/No-Go decision | 1 dia | Stakeholders |

**Total Sprint Points**: 30 (foco em validação)

#### Deliverables
- [ ] Release candidate aprovado
- [ ] Infraestrutura de produção configurada
- [ ] Materiais de lançamento preparados
- [ ] Equipe de suporte treinada

---

## 4. Lançamento MVP (16 Fevereiro 2026)

### 4.1 Estratégia de Lançamento
- **Soft Launch**: 10% dos usuários (1ª semana)
- **Gradual Rollout**: 50% dos usuários (2ª semana)
- **Full Release**: 100% dos usuários (3ª semana)

### 4.2 Critérios de Go-Live
- [ ] Todos os testes de aceitação aprovados
- [ ] Performance dentro dos SLAs definidos
- [ ] Segurança auditada e aprovada
- [ ] Equipe de suporte preparada
- [ ] Infraestrutura validada
- [ ] Plano de rollback testado

### 4.3 Monitoramento Pós-Lançamento
- **Real-time Monitoring**: 24/7 primeiras 72h
- **Daily Reviews**: Primeira semana
- **Weekly Reviews**: Primeiro mês
- **Hotfix Process**: <4h para issues críticos

---

## 5. Gestão de Riscos e Mitigações

### 5.1 Riscos Técnicos
| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Performance em dispositivos 1GB | Alta | Alto | Testes contínuos + otimizações |
| Complexidade da IA offline | Média | Alto | POCs antecipados + fallbacks |
| Sincronização em redes instáveis | Alta | Médio | Retry logic + queue robusta |
| Integração PEC/Saúde Simples | Média | Alto | Mocks + testes de integração |

### 5.2 Riscos de Prazo
| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Atraso na entrega de IA | Média | Alto | Desenvolvimento paralelo + MVP reduzido |
| Feedback beta extenso | Alta | Médio | Timeboxing + priorização rigorosa |
| Bugs críticos em produção | Baixa | Alto | Testing rigoroso + canary deployment |

### 5.3 Riscos de Usuário
| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Resistência à mudança | Alta | Médio | Treinamento + change management |
| Feedback negativo de UX | Média | Alto | Testes de usabilidade frequentes |
| Baixa adoção inicial | Baixa | Alto | Programa de incentivos + suporte |

---

## 6. Métricas de Acompanhamento

### 6.1 Métricas de Desenvolvimento
- **Velocity**: Story points por sprint
- **Burndown**: Progresso do sprint
- **Code Coverage**: >80% em todos os módulos
- **Bug Rate**: <5 bugs/100 story points
- **Technical Debt**: <10% do esforço total

### 6.2 Métricas de Qualidade
- **Defect Density**: <2 bugs/KLOC
- **Test Automation**: >90% cobertura
- **Performance**: Todos os SLAs atendidos
- **Security Score**: >95% em auditorias

### 6.3 Métricas de Negócio
- **User Satisfaction**: >90%
- **Task Completion Rate**: >95%
- **Time to Cadastro**: <2 minutos
- **Sync Success Rate**: >98%
- **Report Generation**: <10 segundos

---

Este plano de sprints está alinhado com os objetivos do MVP e preparado para ajustes baseados em feedback contínuo dos stakeholders.
