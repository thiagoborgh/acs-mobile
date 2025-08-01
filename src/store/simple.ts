/**
 * Configuração básica do store sem dependências externas
 */

// Store básico até as dependências serem instaladas
interface AppState {
  auth: {
    isAuthenticated: boolean;
    user: any;
    loading: boolean;
    error: string | null;
  };
}

const initialState: AppState = {
  auth: {
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null,
  },
};

// Store simples para desenvolvimento inicial
class SimpleStore {
  private state: AppState = initialState;
  private listeners: Array<() => void> = [];

  getState(): AppState {
    return this.state;
  }

  dispatch(action: any): void {
    // Implementação básica
    console.log('Action dispatched:', action);
    this.notifyListeners();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener());
  }
}

export const store = new SimpleStore();
export const persistor = { purge: () => Promise.resolve() };

export type RootState = AppState;
export type AppDispatch = (action: any) => void;
