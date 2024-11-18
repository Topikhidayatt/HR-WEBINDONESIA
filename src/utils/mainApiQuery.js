import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { logOut } from '../store/reducers/authSlice'

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  }
},)

const mainQuery = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions)
  
  if (result?.error?.originalStatus === 403) {
    api.dispatch(logOut())
  }

  if (result?.error?.originalStatus === 401 || result?.error?.status == 401) {
    api.dispatch(logOut())
  }

  return result
}

export const apiSlice = createApi({
  baseQuery: mainQuery,
  reducerPath: 'api',
  endpoints: builder => ({})
})


export const apiSliceHrms = createApi({
  baseQuery: mainQuery,
  reducerPath: 'hrms',
  endpoints: builder => ({})
})

export const apiSliceCompany = createApi({
  baseQuery: mainQuery,
  reducerPath: 'company',
  endpoints: builder => ({})
})

export const apiSliceRegional = createApi({
  baseQuery: mainQuery,
  reducerPath: 'regional',
  endpoints: builder => ({})
})