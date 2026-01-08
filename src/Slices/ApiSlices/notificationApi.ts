
import { cbApiSlice } from './ApiSlices';
import type { PackagesResponse, SendNotificationRequest, SendNotificationResponse } from '@/types/notification.type';

export const notificationApi = cbApiSlice.injectEndpoints({
  endpoints: (build) => ({
    sendNotification: build.mutation<SendNotificationResponse, SendNotificationRequest>({
      query: (body) => ({
        url: '/notifications/send',
        method: 'POST',
        body,
      }),
    }),
    getPackage: build.query<PackagesResponse, void>({
      query: () => '/billing/packages',
    }),
  }),
});

export const { useSendNotificationMutation, useGetPackageQuery } = notificationApi;