"use client";

import { useState, useMemo } from "react";
import { Search, Loader2 } from "lucide-react";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { toast } from "sonner";
import {
  useGetUsersQuery,
  useDeleteUserMutation,
} from "@/Slices/ApiSlices/ApiSlices";
import RewardTable from "./RewardTabel";
import AddRewardDialog from "./AddRewardDialog";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/Component/ui/alert-dialog";

export default function Reward() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [page, setPage] = useState(1);

  const { data: users, isLoading, isFetching } = useGetUsersQuery(page);

  const [deleteRequest, { isLoading: deleteLoading }] = useDeleteUserMutation();

  const allRequests = users?.results || [];
  const totalCount = users?.count || 0;

  // Search filtering (frontend only) - WORKS PERFECTLY
  const filteredRequests = useMemo(() => {
    if (!searchQuery.trim()) return allRequests;

    const term = searchQuery.toLowerCase().trim();
    return allRequests.filter((user) => {
      const username = user.username?.toLowerCase() || "";
      const email = user.email?.toLowerCase() || "";
      return username.includes(term) || email.includes(term);
    });
  }, [allRequests, searchQuery]);

  const handleDelete = async () => {
    if (selectedIds.size === 0) return;
    try {
      await Promise.all(
        Array.from(selectedIds).map((id) => deleteRequest(id).unwrap())
      );
      toast.success("Selected users deleted successfully!");
      setSelectedIds(new Set());
    } catch (err) {
      toast.error("Failed to delete some users");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold">Reward</h1>
        <div className="text-sm text-gray-500">
          Total: <strong>{totalCount}</strong> users
          {searchQuery && ` • Found: ${filteredRequests.length}`}
        </div>
      </div>

      {/* Search & Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1); // Reset to first page when searching
            }}
            className="pl-10"
          />
        </div>

        <div className="flex items-center gap-3">
          {/* Delete Dialog */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                disabled={selectedIds.size === 0 || deleteLoading}
              >
                Delete ({selectedIds.size})
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  You are about to delete <b>{selectedIds.size}</b> user(s). This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-red-600 hover:bg-red-700"
                  onClick={handleDelete}
                >
                  {deleteLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <AddRewardDialog />
        </div>
      </div>

      {/* Table */}
      {isLoading || isFetching ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-gray-300 rounded-2xl">
          <p className="text-3xl font-semibold text-gray-500">
            {searchQuery ? "No users found matching your search" : "No requests found"}
          </p>
        </div>
      ) : (
        <RewardTable
          data={filteredRequests}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          currentPage={page}
          totalCount={totalCount}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}