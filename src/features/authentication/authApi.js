import { apiSlice } from '../../utils/mainApiQuery';

export const AuthApi = apiSlice.injectEndpoints({
  
  endpoints: builder => ({
    login: builder.mutation({
      query: credentials => ({
        url: '/api/v1/auth',
        method: 'POST',
        body: { ...credentials },
      })
    }),
  })
})

export const {
  useLoginMutation
} = AuthApi;