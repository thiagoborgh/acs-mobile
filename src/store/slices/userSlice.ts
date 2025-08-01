// Placeholder para outros slices até instalar as dependências

interface GenericState {
  loading: boolean;
  error: string | null;
}

interface GenericAction {
  type: string;
  payload?: any;
}

const createBasicReducer = (name: string) => {
  const initialState: GenericState = {
    loading: false,
    error: null,
  };

  return (state: GenericState = initialState, action: GenericAction): GenericState => {
    switch (action.type) {
      case `${name}/loading`:
        return { ...state, loading: action.payload };
      case `${name}/error`:
        return { ...state, error: action.payload };
      case `${name}/reset`:
        return initialState;
      default:
        return state;
    }
  };
};

export const userReducer = createBasicReducer('user');
export const syncReducer = createBasicReducer('sync');
export const searchReducer = createBasicReducer('search');
export const networkReducer = createBasicReducer('network');
export const uiReducer = createBasicReducer('ui');
export const settingsReducer = createBasicReducer('settings');

export default userReducer;
