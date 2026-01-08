import {
  ActivityResponse,
  AuthState,
  DashboardAnalytics,
  LoginCredentials,
  Package,
  PackageResponse,
  RevenueGrowthChart,
  Role,
  updateUser,
  updateUserData,
  User,
  UserProfileResponse,
  UserResponse,
} from "@/interfaces/interface";
import { baseQueryWithReauth } from "@/lib/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const cbApiSlice = createApi({
  reducerPath: "cbApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Auth", "Package", "Concierge"],
  endpoints: (builder) => ({
    // authentication api

    adminLogin: builder.mutation<AuthState, LoginCredentials>({
      query: (user) => ({
        url: "/auth/admin/login",
        method: "POST",
        body: user,
      }),
    }),

    forgotPassword: builder.mutation<void, { email: string }>({
      query: ({ email }) => ({
        url: "/auth/password-reset/request/",
        method: "POST",
        body: { email },
      }),
    }),

    verifyOtp: builder.mutation<
      { message: string; access_token: string },
      { email: string; otp: string | number }
    >({
      query: ({ email, otp }) => ({
        url: "/auth/password-reset/verify/",
        method: "POST",
        body: { email, otp },
      }),
    }),
    newPassword: builder.mutation<
      void,
      { password: string; c_password: string | number }
    >({
      query: ({ password, c_password }) => ({
        url: "/auth/password-reset/confirm/",
        method: "POST",
        body: { new_password: password, confirm_password: c_password },
      }),
    }),
    changePassword: builder.mutation<
      { message: string },
      { old_password: string; new_password: string; confirm_password: string }
    >({
      query: ({ old_password, new_password, confirm_password }) => ({
        url: "/auth/change-password/",
        method: "PUT",
        body: { old_password, new_password, confirm_password },
      }),
    }),
    // user api
    user: builder.query<UserProfileResponse, void>({
      query: () => `/accounts/me`,
      providesTags: ["User"],
    }),
    userUpdate: builder.mutation<User, FormData>({
      query: (data) => ({
        url: "/accounts/me",
        method: "PATCH",
        body: data,
        prepareHeaders: (headers: any) => {
          headers.delete("Content-Type");
          return headers;
        },
      }),
      invalidatesTags : ["User"]
    }),
    roleUpdate: builder.mutation<
      Role,
      { role: string; userId: string | number | null }
    >({
      query: (data) => ({
        url: `/auth/admin/users/${data.userId}/assign-role/`,
        method: "POST",
        body: { role: data.role },
        prepareHeaders: (headers: any) => {
          headers.delete("Content-Type");
          return headers;
        },
      }),
      invalidatesTags : ["User"]
    }),

    editRewoard: builder.mutation<
      { success: boolean; message: string },
      {
        bonus_experiences: number;
        userId: string | number | null;
      }
    >({
      query: ({ bonus_experiences, userId }) => ({
        url: `/auth/admin/users/${userId}`,
        method: "PATCH",

        body: { bonus_experiences },
      }),
      invalidatesTags: ["Concierge"],
      // onQueryStarted : (_ , {queryFulfilled , getState })=>{

      // }
    }),
    // package
    addPackage: builder.mutation<Package, Package>({
      query: (pkg) => ({
        url: "/billing/packages",
        method: "POST",
        body: pkg,
      }),
      invalidatesTags: ["Package"],
    }),
    deletePackage: builder.mutation<void, number | string | undefined>({
      query: (pkg_id) => ({
        url: `/billing/packages/${pkg_id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Package"],
    }),
    updatePackage: builder.mutation<Package, Package>({
      query: (pkg) => ({
        url: `/billing/packages/${pkg.id}`,
        method: "PATCH",
        body: pkg,
      }),
      invalidatesTags: ["Package"],
    }),

    getPackages: builder.query<PackageResponse, void>({
      query: () => `/billing/packages`,
      providesTags: ["Package"],
    }),

    // user api


    getUsers: builder.query<UserResponse,  number>({
      query: (info) => ({
        url: `/auth/admin/users?page=${info===undefined ? 1: info}`, // Base URL
      }),
      providesTags: ["User"],
    }),

    updateUser: builder.mutation<updateUser, updateUserData>({
      query: (user) => ({
        url: `/auth/admin/users/${user.id}`,
        method: "PATCH",
        body: {
          username: user.username,
          email: user.email,
          package: user.package,
        },
      }),
      invalidatesTags: ["User"],
    }),
    deleteUser: builder.mutation<void, number | string | null>({
      query: (id) => ({
        url: `/auth/admin/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),

    // dashboard page api

    getStats: builder.query<DashboardAnalytics, void>({
      query: () => `/billing/stats/`,
      providesTags: ["User"],
    }),
    getReveneu: builder.query<RevenueGrowthChart, void>({
      query: () => `/billing/stats/revenue-growth/`,
      providesTags: ["User"],
    }),
    // ApiSlices/ApiSlices.ts
    reveneuTime: builder.query<RevenueGrowthChart, string>({
      query: (timeframe) =>
        `/billing/stats/revenue-growth?timeframe=${timeframe}`,
      providesTags: ["User"],
    }),
    getActivity: builder.query<ActivityResponse, void>({
      query: () => `/activity/`,
      providesTags: ["User"],
    }),
  }),
});

export const {
  useRoleUpdateMutation,
  useEditRewoardMutation,
  useUserUpdateMutation,
  useUserQuery,
  useChangePasswordMutation,
  useNewPasswordMutation,
  useGetActivityQuery,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useGetReveneuQuery,
  useReveneuTimeQuery,
  useAdminLoginMutation,
  useAddPackageMutation,
  useGetPackagesQuery,
  useDeletePackageMutation,
  useUpdatePackageMutation,
  useGetUsersQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetStatsQuery,
} = cbApiSlice;
