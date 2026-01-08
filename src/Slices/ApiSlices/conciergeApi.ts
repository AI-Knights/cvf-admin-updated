// src/store/features/conciergeApi.ts
import { cbApiSlice } from "./ApiSlices";
import type {
  ConciergeListResponse,
  ConciergeRequest,
} from "@/types/concierge.type";

export const conciergeApi = cbApiSlice.injectEndpoints({
  endpoints: (build) => ({
    getConciergeRequests: build.query<
      ConciergeListResponse,
      { search?: string; page?: number }
    >({
      query: ({ search = "", page = 1 }) => ({
        url: "/planner/admin/concierge-requests",
        params: { search: search || undefined, page },
      }),
      providesTags: ["Concierge"],
    }),

    getConciergeRequest: build.query<ConciergeRequest, number>({
      query: (id) => `/planner/admin/concierge-requests/${id}`,
      providesTags: ["Concierge"],
    }),

    updateConciergeRequest: build.mutation<
      ConciergeRequest,
      Partial<ConciergeRequest> & { id: number }
    >({
      query: ({ id, ...patch }) => ({
        url: `/planner/admin/concierge-requests/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: ["Concierge"],
    }),

    approveConciergeRequest: build.mutation<
      ConciergeListResponse,
      ConciergeRequest
    >({
      query: ({
        email,
        id,
        name,
        phone_number,
        request_date,
        special_note,
        status,
      }) => ({
        url: `/planner/admin/concierge-requests/${id}`,
        method: "PUT",
        body: { email: email, phone_number: phone_number, request_date: request_date },
      }),
      invalidatesTags: ["Concierge"],
    }),

    deleteConciergeRequest: build.mutation<void, number>({
      query: (id) => ({
        url: `/planner/admin/concierge-requests/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Concierge"],
    }),
    sendRewardAccess: build.mutation<
      { success: boolean; message: string },
      {
        user_email: string;
        package_name: string;
        free_generations: number;
      }
    >({
      query: (body) => ({
        url: "/planner/admin/concierge-requests",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Concierge"],
      // onQueryStarted : (_ , {queryFulfilled , getState })=>{

      // }
    }),
    getProductById: build.query<void,{id: number}>({
      query: ({id})=> `/planner/admin/concierge-requests/${id}`
    })
  }),
});

export const {
  useGetConciergeRequestsQuery,
  useDeleteConciergeRequestMutation,
  useApproveConciergeRequestMutation,
  useUpdateConciergeRequestMutation,
  useSendRewardAccessMutation,
  useLazyGetProductByIdQuery
} = conciergeApi;
