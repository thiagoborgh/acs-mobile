/**
 * Utilitários de validação para o ACS Mobile
 */

export class Validators {
  /**
   * Valida CPF usando algoritmo oficial
   */
  static validateCPF(cpf: string): boolean {
    // Remove formatação
    const cleanCPF = cpf.replace(/[^\d]/g, '');
    
    // Verifica se tem 11 dígitos
    if (cleanCPF.length !== 11) return false;
    
    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1{10}$/.test(cleanCPF)) return false;
    
    // Validação do primeiro dígito verificador
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(cleanCPF[i]) * (10 - i);
    }
    let digit = 11 - (sum % 11);
    if (digit >= 10) digit = 0;
    if (digit !== parseInt(cleanCPF[9])) return false;
    
    // Validação do segundo dígito verificador
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(cleanCPF[i]) * (11 - i);
    }
    digit = 11 - (sum % 11);
    if (digit >= 10) digit = 0;
    if (digit !== parseInt(cleanCPF[10])) return false;
    
    return true;
  }
  
  /**
   * Valida CNS (Cartão Nacional de Saúde)
   */
  static validateCNS(cns: string): boolean {
    const cleanCNS = cns.replace(/[^\d]/g, '');
    
    if (cleanCNS.length !== 15) return false;
    
    // CNS provisório (começando com 7, 8 ou 9)
    if (/^[789]/.test(cleanCNS)) {
      let sum = 0;
      for (let i = 0; i < 15; i++) {
        sum += parseInt(cleanCNS[i]) * (15 - i);
      }
      return sum % 11 === 0;
    }
    
    // CNS definitivo (começando com 1 ou 2)
    if (/^[12]/.test(cleanCNS)) {
      let sum = 0;
      for (let i = 0; i < 11; i++) {
        sum += parseInt(cleanCNS[i]) * (15 - i);
      }
      
      const remainder = sum % 11;
      let dv = 11 - remainder;
      
      if (dv === 11) dv = 0;
      if (dv === 10) {
        sum += 2;
        dv = 11 - (sum % 11);
        if (dv === 11) dv = 0;
        return cleanCNS.substring(11) === `00${dv}`;
      }
      
      return cleanCNS.substring(11) === `000${dv}`;
    }
    
    return false;
  }
  
  /**
   * Valida CEP
   */
  static validateCEP(cep: string): boolean {
    const cleanCEP = cep.replace(/[^\d]/g, '');
    return /^\d{8}$/.test(cleanCEP);
  }
  
  /**
   * Valida telefone brasileiro
   */
  static validatePhone(phone: string): boolean {
    const cleanPhone = phone.replace(/[^\d]/g, '');
    // Aceita telefone fixo (10 dígitos) ou celular (11 dígitos)
    return /^(\d{10}|\d{11})$/.test(cleanPhone) && /^[1-9]/.test(cleanPhone);
  }
  
  /**
   * Valida email
   */
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  /**
   * Valida data de nascimento
   */
  static validateBirthDate(date: Date): { valid: boolean; message?: string } {
    const now = new Date();
    const age = now.getFullYear() - date.getFullYear();
    
    if (date > now) {
      return { valid: false, message: 'Data não pode ser no futuro' };
    }
    
    if (age > 150) {
      return { valid: false, message: 'Idade muito avançada' };
    }
    
    return { valid: true };
  }
  
  /**
   * Valida se uma string contém apenas letras e espaços
   */
  static validateName(name: string): boolean {
    return /^[a-zA-ZÀ-ÿ\s]+$/.test(name) && name.trim().length >= 2;
  }
  
  /**
   * Valida coordenadas GPS
   */
  static validateCoordinates(lat: number, lng: number): boolean {
    return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
  }
}

/**
 * Utilitários de formatação
 */
export class Formatters {
  /**
   * Formata CPF
   */
  static formatCPF(cpf: string): string {
    const clean = cpf.replace(/[^\d]/g, '');
    return clean.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
  
  /**
   * Formata CNS
   */
  static formatCNS(cns: string): string {
    const clean = cns.replace(/[^\d]/g, '');
    return clean.replace(/(\d{3})(\d{4})(\d{4})(\d{4})/, '$1 $2 $3 $4');
  }
  
  /**
   * Formata CEP
   */
  static formatCEP(cep: string): string {
    const clean = cep.replace(/[^\d]/g, '');
    return clean.replace(/(\d{5})(\d{3})/, '$1-$2');
  }
  
  /**
   * Formata telefone
   */
  static formatPhone(phone: string): string {
    const clean = phone.replace(/[^\d]/g, '');
    
    if (clean.length === 10) {
      return clean.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    
    if (clean.length === 11) {
      return clean.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    
    return phone;
  }
  
  /**
   * Formata data para exibição
   */
  static formatDate(date: Date, format: 'short' | 'long' | 'time' = 'short'): string {
    if (!date) return '';
    
    switch (format) {
      case 'short':
        return date.toLocaleDateString('pt-BR');
      case 'long':
        return date.toLocaleDateString('pt-BR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
      case 'time':
        return date.toLocaleString('pt-BR');
      default:
        return date.toLocaleDateString('pt-BR');
    }
  }
  
  /**
   * Formata nome próprio (primeira letra maiúscula)
   */
  static formatProperName(name: string): string {
    return name
      .toLowerCase()
      .split(' ')
      .map(word => {
        // Preposições que devem ficar em minúsculo
        const prepositions = ['de', 'da', 'do', 'das', 'dos', 'e'];
        if (prepositions.includes(word) && word !== name.toLowerCase().split(' ')[0]) {
          return word;
        }
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(' ');
  }
  
  /**
   * Formata moeda brasileira
   */
  static formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  }
  
  /**
   * Formata número com separadores de milhares
   */
  static formatNumber(value: number): string {
    return new Intl.NumberFormat('pt-BR').format(value);
  }
  
  /**
   * Formata percentual
   */
  static formatPercentage(value: number, decimals: number = 1): string {
    return `${value.toFixed(decimals)}%`;
  }
}

/**
 * Utilitários de texto e busca
 */
export class TextUtils {
  /**
   * Normaliza texto para busca (remove acentos, converte para minúsculo)
   */
  static normalize(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9\s]/g, '') // Remove caracteres especiais
      .trim();
  }
  
  /**
   * Calcula distância de Levenshtein entre duas strings
   */
  static levenshteinDistance(str1: string, str2: string): number {
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            matrix[i][j - 1] + 1, // insertion
            matrix[i - 1][j] + 1 // deletion
          );
        }
      }
    }
    
    return matrix[str2.length][str1.length];
  }
  
  /**
   * Calcula similaridade entre duas strings (0-1)
   */
  static similarity(str1: string, str2: string): number {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const distance = this.levenshteinDistance(longer, shorter);
    return (longer.length - distance) / longer.length;
  }
  
  /**
   * Trunca texto e adiciona reticências
   */
  static truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength - 3) + '...';
  }
  
  /**
   * Destaca termos encontrados em uma string
   */
  static highlight(text: string, searchTerm: string): string {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }
  
  /**
   * Gera slug a partir de uma string
   */
  static slugify(text: string): string {
    return this.normalize(text)
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
}

/**
 * Utilitários de data e tempo
 */
export class DateUtils {
  /**
   * Calcula idade a partir da data de nascimento
   */
  static calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }
  
  /**
   * Verifica se uma data está em um intervalo
   */
  static isDateInRange(date: Date, startDate: Date, endDate: Date): boolean {
    return date >= startDate && date <= endDate;
  }
  
  /**
   * Adiciona dias a uma data
   */
  static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
  
  /**
   * Calcula diferença em dias entre duas datas
   */
  static daysDifference(date1: Date, date2: Date): number {
    const oneDay = 24 * 60 * 60 * 1000;
    return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
  }
  
  /**
   * Formata duração em formato legível
   */
  static formatDuration(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ${hours % 24}h`;
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
    return `${seconds}s`;
  }
  
  /**
   * Verifica se é hoje
   */
  static isToday(date: Date): boolean {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }
  
  /**
   * Verifica se é esta semana
   */
  static isThisWeek(date: Date): boolean {
    const today = new Date();
    const weekStart = new Date(today.setDate(today.getDate() - today.getDay()));
    const weekEnd = new Date(today.setDate(today.getDate() - today.getDay() + 6));
    
    return date >= weekStart && date <= weekEnd;
  }
}

/**
 * Utilitários de performance e otimização
 */
export class PerformanceUtils {
  /**
   * Debounce function para reduzir chamadas frequentes
   */
  static debounce<T extends (...args: any[]) => void>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: ReturnType<typeof setTimeout>;
    
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }
  
  /**
   * Throttle function para limitar frequência de execução
   */
  static throttle<T extends (...args: any[]) => void>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }
  
  /**
   * Mede tempo de execução de uma função
   */
  static async measureTime<T>(
    func: () => Promise<T> | T,
    label?: string
  ): Promise<{ result: T; duration: number }> {
    const start = performance.now();
    const result = await func();
    const duration = performance.now() - start;
    
    if (label) {
      console.log(`${label}: ${duration.toFixed(2)}ms`);
    }
    
    return { result, duration };
  }
  
  /**
   * Chunking para processar arrays grandes em lotes
   */
  static chunk<T>(array: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
  
  /**
   * Sleep/delay assíncrono
   */
  static sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

/**
 * Utilitários de rede e conectividade
 */
export class NetworkUtils {
  /**
   * Verifica se uma URL é válida
   */
  static isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
  
  /**
   * Calcula hash simples para verificação de integridade
   */
  static async generateHash(data: any): Promise<string> {
    const serialized = JSON.stringify(data);
    // Hash simples baseado no conteúdo
    let hash = 0;
    for (let i = 0; i < serialized.length; i++) {
      const char = serialized.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(36);
  }
  
  /**
   * Comprime dados para transmissão
   */
  static compressData(data: any): string {
    // Implementação simples de compressão
    // Em produção, usar biblioteca como pako ou similar
    return JSON.stringify(data);
  }
  
  /**
   * Descomprime dados recebidos
   */
  static decompressData(compressedData: string): any {
    try {
      return JSON.parse(compressedData);
    } catch {
      return null;
    }
  }
}

/**
 * Utilitários de erro e logging
 */
export class ErrorUtils {
  /**
   * Formata erro para exibição ao usuário
   */
  static formatErrorForUser(error: Error): string {
    // Mapeamento de erros técnicos para mensagens amigáveis
    const errorMessages: Record<string, string> = {
      'Network request failed': 'Problema de conexão. Verifique sua internet.',
      'Timeout': 'A operação demorou muito. Tente novamente.',
      'Unauthorized': 'Sessão expirada. Faça login novamente.',
      'Forbidden': 'Você não tem permissão para esta ação.',
      'Not Found': 'Recurso não encontrado.',
      'Internal Server Error': 'Erro interno do servidor. Tente novamente mais tarde.',
    };
    
    return errorMessages[error.message] || 'Erro inesperado. Tente novamente.';
  }
  
  /**
   * Log estruturado de erro
   */
  static logError(error: Error, context?: Record<string, any>): void {
    const errorLog = {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      context,
    };
    
    console.error('[ACS Mobile Error]', errorLog);
    
    // Em produção, enviar para serviço de monitoramento
    // crashlytics().recordError(error);
  }
}
