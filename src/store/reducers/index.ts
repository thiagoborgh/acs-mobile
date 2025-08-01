/**
 * Root reducer combinando todos os reducers do app
 */

import { combineReducers } from '@reduxjs/toolkit';

import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import syncReducer from './slices/syncSlice';
import searchReducer from './slices/searchSlice';
import networkReducer from './slices/networkSlice';
import uiReducer from './slices/uiSlice';
import settingsReducer from './slices/settingsSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  sync: syncReducer,
  search: searchReducer,
  network: networkReducer,
  ui: uiReducer,
  settings: settingsReducer,
});

export default rootReducer;
