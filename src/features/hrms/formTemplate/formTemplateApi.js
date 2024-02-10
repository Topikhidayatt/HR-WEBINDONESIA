import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const FormTemplateApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        formTemplateList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/formTemplate?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        formTemplateView: builder.query({
            query: (id) => ({
                url: `api/v1/hrms/formTemplate/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        formTemplateCreate: builder.mutation({
            query: (body) => ({
                url: `api/v1/hrms/formTemplate`,
                method: 'POST',
                body: body
            })
        }),
        formTemplateUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/formTemplate/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    })
})

export const {
    useFormTemplateListQuery,
    useLazyFormTemplateListQuery,
    useFormTemplateViewQuery,
    useFormTemplateCreateMutation,
    useFormTemplateUpdateMutation
} = FormTemplateApi;