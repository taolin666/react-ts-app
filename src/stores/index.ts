import { configureStore } from '@reduxjs/toolkit'
import type { Reducer, UnknownAction } from '@reduxjs/toolkit'
import userReducer from './modules/users'
import type {UsersState} from './modules/users'
import signsReducer from './modules/signs'
import checksReducer from './modules/checks'
import newsReducer from './modules/news'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { useDispatch } from 'react-redux'
import type { PersistPartial } from 'redux-persist/es/persistReducer'

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
  whitelist: ['token']
}
const store = configureStore({
    reducer: {
      // Reducer<UsersState & PersistPartial, UnknownAction>
      users: persistReducer(persistConfig, userReducer) as Reducer<UsersState & PersistPartial, UnknownAction>,
      signs: signsReducer,
      checks: checksReducer,
      news: newsReducer
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
          serializableCheck: false
      })
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
persistStore(store)

export default store