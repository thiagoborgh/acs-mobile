/**
 * Configuração do Redux Store para ACS Mobile
 */

import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import rootReducer from './reducers';
import rootSaga from './sagas';

// Configuração do Redux Persist
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: [
    'auth', 
    'user', 
    'settings',
    // Não persistir dados sensíveis que devem ficar apenas no SQLite
  ],
  blacklist: [
    'network',
    'ui',
    'sync',
    'search',
  ],
};

// Middleware do Redux Saga
const sagaMiddleware = createSagaMiddleware();

// Reducer com persistência
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configuração do store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/REGISTER',
        ],
      },
    }).concat(sagaMiddleware),
  devTools: typeof __DEV__ !== 'undefined' && __DEV__,
});

// Configuração do persistor
export const persistor = persistStore(store);

// Inicialização dos sagas
sagaMiddleware.run(rootSaga);

// Tipos do Redux
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
