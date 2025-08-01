/**
 * Componente principal da aplicação ACS Mobile
 */

import React from 'react';
import { 
  SafeAreaView, 
  StatusBar, 
  StyleSheet, 
  Text, 
  View,
  ScrollView 
} from 'react-native';

interface AppProps {}

const App: React.FC<AppProps> = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.scrollView}>
        <View style={styles.body}>
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>ACS Mobile MVP</Text>
            <Text style={styles.sectionDescription}>
              Aplicativo para Agentes Comunitários de Saúde
            </Text>
          </View>
          
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Funcionalidades Principais</Text>
            <Text style={styles.sectionDescription}>
              • Cadastro simplificado em 3 etapas{'\n'}
              • Visitas domiciliares offline{'\n'}
              • Busca inteligente com IA{'\n'}
              • Relatórios dinâmicos{'\n'}
              • Sincronização robusta
            </Text>
          </View>

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Status do Projeto</Text>
            <Text style={styles.sectionDescription}>
              Estrutura base criada com:{'\n'}
              ✅ Arquitetura técnica definida{'\n'}
              ✅ Plano de sprints elaborado{'\n'}
              ✅ Tecnologias selecionadas{'\n'}
              ✅ Cenários de teste documentados{'\n'}
              ✅ Riscos mapeados e mitigados
            </Text>
          </View>

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Próximos Passos</Text>
            <Text style={styles.sectionDescription}>
              1. Instalar dependências do React Native{'\n'}
              2. Configurar ambiente de desenvolvimento{'\n'}
              3. Implementar sistema de autenticação{'\n'}
              4. Desenvolver cadastro em 3 etapas{'\n'}
              5. Integrar IA offline
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    backgroundColor: '#f8f9fa',
  },
  body: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  sectionContainer: {
    marginBottom: 32,
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  sectionDescription: {
    fontSize: 16,
    fontWeight: '400',
    color: '#34495e',
    lineHeight: 24,
  },
});

export default App;
