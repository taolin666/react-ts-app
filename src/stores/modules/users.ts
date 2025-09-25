import http from '../../utils/http'
import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
export type Info = {
  [index: string]: unknown
}
type Token = string
export type UsersState = {
  infos: Info,
  token: Token
}
type Login = {
  email: string,
  pass: string
}

const usersSlice = createSlice({
    name: 'users',
    initialState: {
      infos: {},
      token: ''
    } as UsersState,
    reducers: {
      updateToken(state, actions:PayloadAction<Token>) {
        state.token = actions.payload
      },
      updateInfos(state, actions:PayloadAction<Info>) {
        state.infos = actions.payload
      },
      clearToken(state) {
        state.token = ''
      }
    }
})
export const {updateToken, updateInfos, clearToken} = usersSlice.actions
export const loginAction = createAsyncThunk('users/loginAction', async (payload:Login) => {
  const res = await http.post('/users/login', payload)
  return res
})
export const infosAction = createAsyncThunk('users/InfosAction', async () => {
  const res = await http.get('/users/infos')
  return res
})

export default usersSlice.reducer