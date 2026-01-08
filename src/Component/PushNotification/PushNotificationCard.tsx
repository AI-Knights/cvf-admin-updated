// Component/notifications/PushNotificationCard.tsx
"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/Component/ui/form";
import { Input } from "@/Component/ui/input";
import { Textarea } from "@/Component/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Component/ui/select";
import { Button } from "@/Component/ui/button";
import { Card } from "@/Component/ui/card";

import { IoMdNotificationsOutline } from "react-icons/io";
import { useSendNotificationMutation } from "@/Slices/ApiSlices/notificationApi";
import { useGetPackagesQuery } from "@/Slices/ApiSlices/ApiSlices";
import { SendNotificationForm, sendNotificationSchema } from "@/schema/notification.schema";
import { toast } from "react-toastify";

export default function PushNotificationCard() {
  const [sendNotification, { isLoading: isSending }] = useSendNotificationMutation();
  const { data: packagesData, isLoading: loadingPackages } = useGetPackagesQuery();

  const packages = packagesData?.results || [];

  const form = useForm<SendNotificationForm>({
    resolver: zodResolver(sendNotificationSchema),
    defaultValues: {
      title: "",
      message: "",
      target_audience: "",
    },
  });

  const messageLength = form.watch("message")?.length || 0;

  const onSubmit = async (values: SendNotificationForm) => {
    try {
      await sendNotification({
        title: values.title,
        message: values.message,
        target_audience: values.target_audience,
      }).unwrap();

      toast.success("Notification queued successfully!");
      form.reset();
    } catch (err) {
      const error = err as {data: {message: string;}}
      toast.error(error?.data?.message || "Failed to send notification");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-semibold mb-10">Send Push Notification</h2>

      <Card className="border border-gray-200 bg-white rounded-xl px-8 py-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="text-blue-500 text-5xl">
            <IoMdNotificationsOutline />
          </div>
          <div>
            <h3 className="font-semibold text-2xl">Compose Notification</h3>
            <p className="text-gray-500 text-sm mt-1">
              Create and send push notifications to your users
            </p>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Title */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl font-semibold">
                    Notification Title
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter notification title"
                      className="bg-gray-50 px-4 py-4 text-base rounded-xl"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Message */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl font-semibold">Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter message (max 100 characters)"
                      rows={4}
                      className="bg-gray-50 px-4 py-4 text-base rounded-xl resize-none"
                      {...field}
                      onChange={(e) => {
                        if (e.target.value.length <= 100) {
                          field.onChange(e);
                        }
                      }}
                    />
                  </FormControl>
                  <div className="text-right text-xs text-gray-400 mt-1">
                    {messageLength} / 100 characters
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Target Audience - Real Packages */}
            <FormField
              control={form.control}
              name="target_audience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl font-semibold">Target Audience</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={loadingPackages}
                  >
                    <FormControl>
                      <SelectTrigger className="bg-gray-50 px-4 py-4 text-base rounded-xl">
                        <SelectValue placeholder={loadingPackages ? "Loading packages..." : "Select audience"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white">
                      <SelectItem value="All Users">All Users</SelectItem>
                      {packages.map((pkg) => (
                        <SelectItem className="hover:bg-gray-200" key={pkg.id} value={pkg.name}>
                          {pkg.name} ({pkg.price === "0.00" ? "Free" : `$${pkg.price}`})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit */}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isSending || loadingPackages}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 rounded-xl text-lg transition"
              >
                {isSending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Notification"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </Card>
    </div>
  );
}