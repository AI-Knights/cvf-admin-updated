// components/reward/AddRewardDialog.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2, Plus, Search, User2, X } from "lucide-react";
import { useDebounce } from "use-debounce";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Component/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/Component/ui/form";
import { Input } from "@/Component/ui/input";
import { Button } from "@/Component/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/Component/ui/avatar";
import { toast } from "sonner";
import { useSendRewardAccessMutation } from "@/Slices/ApiSlices/conciergeApi";
import { RewardFormData, rewardSchema } from "@/schema/reward.schema";
import {
  useEditRewoardMutation,
  useGetUsersQuery,
} from "@/Slices/ApiSlices/ApiSlices";
import { User } from "@/interfaces/interface";

export default function AddRewardDialog() {
  const [userId, setUserId] = useState<number | string | null>(0);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery] = useDebounce(searchQuery, 500);
  const [page , setPage] = useState(1);

  // This controls whether dropdown is visible
  const [showDropdown, setShowDropdown] = useState(false);

  const { data: usersData } = useGetUsersQuery(page);
  const users = usersData?.results || [];

  const [editRewoard, { isLoading }] = useEditRewoardMutation();

  const form = useForm<RewardFormData>({
    resolver: zodResolver(rewardSchema),
    defaultValues: {
      user_search: "",
      free_generations: 0,
    },
  });

  // Filtered users based on debounced query
  const filteredUsers = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    const query = debouncedQuery.toLowerCase();
    return users
      .filter(
        (user: any) =>
          user.name?.toLowerCase().includes(query) ||
          user.email?.toLowerCase().includes(query)
      )
      .slice(0, 6);
  }, [debouncedQuery, users]);

  // Show dropdown when typing (and has results or query)
  useEffect(() => {
    if (debouncedQuery.trim() && filteredUsers.length > 0) {
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  }, [debouncedQuery, filteredUsers.length]);

  // Handle user selection
  const handleUserSelect = (
    email: string,
    id: number | string | null,
    name?: string
  ) => {
    form.setValue("user_search", email);
    setUserId(id);
    setSearchQuery(email); // Show email in input
    setShowDropdown(false); // Close dropdown immediately
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchQuery("");
    form.setValue("user_search", "");
    setShowDropdown(false);
  };

  const onSubmit = async (data: RewardFormData) => {
    try {
      await editRewoard({
        bonus_experiences: data.free_generations,
        userId,
      }).unwrap();
      console.log(data, userId);

      toast.success("Reward access granted successfully!");
      form.reset();
      setSearchQuery("");
      setOpen(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to send reward");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Add Reward
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Give Free Access
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Search User with Smart Dropdown */}
            <FormField
              control={form.control}
              name="user_search"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">
                    Search users
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

                      <Input
                        placeholder="Search by name or email..."
                        className="pl-10 pr-10 h-12 bg-gray-50"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          field.onChange(e);
                          // Keep dropdown open while typing
                          if (e.target.value) setShowDropdown(true);
                        }}
                        onFocus={() => debouncedQuery && setShowDropdown(true)}
                      />

                      {/* Clear button */}
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={handleClearSearch}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}

                      {/* Dropdown */}
                      {showDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-64 overflow-y-auto">
                          {filteredUsers.length > 0 ? (
                            filteredUsers.map((user: User) => (
                              <button
                                key={user.id}
                                type="button"
                                onClick={() =>
                                  handleUserSelect(
                                    user.email,
                                    user?.id,
                                    user.username
                                  )
                                }
                                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left first:rounded-t-lg last:rounded-b-lg"
                              >
                                <Avatar className="h-10 w-10">
                                  {user.personal_profile?.profile_picture ? (
                                    <AvatarImage
                                      src={
                                        user.personal_profile?.profile_picture
                                      }
                                    />
                                  ) : (
                                    <AvatarFallback>
                                      <User2 />
                                    </AvatarFallback>
                                  )}
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-gray-900 truncate">
                                    {user.username || "No Name"}
                                  </p>
                                  <p className="text-sm text-gray-500 truncate">
                                    {user.email}
                                  </p>
                                </div>
                              </button>
                            ))
                          ) : debouncedQuery ? (
                            <div className="p-8 text-center text-gray-500">
                              No users found
                            </div>
                          ) : null}
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Number of Generations */}
            <FormField
              control={form.control}
              name="free_generations"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">
                    Number of free generate access
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={1}
                      max={1000}
                      placeholder="1"
                      className="h-12 bg-gray-50 text-lg"
                      {...field}
                      // This is the magic line — converts string → number safely
                      onChange={(e) => {
                        const value = e.target.value;
                        const num = value === "" ? null : Number(value);
                        field.onChange(num);
                      }}
                      // Optional: keep input clean when empty
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Submit */}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isLoading || !form.watch("user_search").trim()}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-6 text-lg rounded-xl disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Give access"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
