/**
 * Slice de autenticação
 */

interface AuthState {
  isAuthenticated: boolean;
  user: any | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

interface AuthAction {
  type: string;
  payload?: any;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
};

export default function authReducer(
  state: AuthState = initialState,
  action: AuthAction
): AuthState {
  switch (action.type) {
    case 'auth/loginStart':
      return {
        ...state,
        loading: true,
        error: null,
      };
    
    case 'auth/loginSuccess':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        error: null,
      };
    
    case 'auth/loginFailure':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: action.payload,
      };
    
    case 'auth/logout':
      return {
        ...initialState,
      };
    
    case 'auth/clearError':
      return {
        ...state,
        error: null,
      };
    
    default:
      return state;
  }
}

// Action creators
export const authActions = {
  loginStart: () => ({ type: 'auth/loginStart' as const }),
  loginSuccess: (user: any, token: string) => ({
    type: 'auth/loginSuccess' as const,
    payload: { user, token },
  }),
  loginFailure: (error: string) => ({
    type: 'auth/loginFailure' as const,
    payload: error,
  }),
  logout: () => ({ type: 'auth/logout' as const }),
  clearError: () => ({ type: 'auth/clearError' as const }),
};
