"use client";

import { useEffect, useMemo, useState } from "react";
import UserList from "../List/UserLIst";
import { User } from "@/interfaces/interface";
import {
  useDeleteUserMutation,
  useGetUsersQuery,
} from "@/Slices/ApiSlices/ApiSlices";
import { toast } from "react-toastify";

interface Props {
  searchEmail: string;
  status: string;
}

export default function ManageUserProfiles({ searchEmail, status }: Props) {
  const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation();
  const [currentPage, setCurrentPage] = useState(1);


  const { data: queryData, isLoading, isError } = useGetUsersQuery(currentPage);
  console.log("Query data:", queryData);
  // Use the data directly
  // Get data and pagination info from query
  const allUsers: User[] = queryData?.results ?? [];
  const totalCount = queryData?.count ?? 0;
  const nextPage = queryData?.next ? currentPage + 1 : 0;
  const prevPage = queryData?.previous ? currentPage - 1 : 0 ;

const filteredUsers = useMemo(() => {
  let filtered = [...allUsers];

  // 1. Email/Username search — already working, keep it
  if (searchEmail?.trim()) {
    const term = searchEmail.toLowerCase().trim();
    filtered = filtered.filter(
      (user) =>
        user.email?.toLowerCase().includes(term) ||
        user.username?.toLowerCase().includes(term)
    );
  }

  // 2. Status filtering — THIS IS THE ONLY FIXED PART
  if (status && status.trim() !== "") {
    const lowerStatus = status.trim().toLowerCase();

    // Only apply filter if it's not "all", "all status", empty, etc.
    if (lowerStatus !== "all" && lowerStatus !== "all status") {
      const wantActive = lowerStatus === "active";

      filtered = filtered.filter((user) => {
        // This is the key: safely read is_active (handles undefined/null)
        const isUserActive = !!user.personal_profile?.subscription?.status; // converts true → true, false/null/undefined → false
        return isUserActive === wantActive;
      });
    }
  }

  return filtered;
}, [allUsers, searchEmail, status]);
  const deleteUserProfile = async (id: number | string | null) => {
    if (!id) return;

    try {
      await deleteUser(id).unwrap();
      toast.success("User deleted successfully");
    } catch (error) {
      toast.error("Failed to delete user");
    }
  };

  // Loading & error states
  if (isLoading) {
    return <div className="mt-20 text-center">Loading users...</div>;
  }

  if (isError) {
    return (
      <div className="mt-20 text-center text-red-600">Failed to load users</div>
    );
  }

  return (
    <div className="mx-auto mt-20">
      <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">User Profiles</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage user accounts and their subscription status
          </p>
        </div>

        <div className="overflow-x-auto p-4">
          <UserList
            users={filteredUsers}
            deleteUserProfile={deleteUserProfile}
          />
        </div>
      </div>
      <div className="pagination-controls gap-6 flex justify-center items-center ">
        <button
          onClick={() => setCurrentPage(prevPage)}
          disabled={!prevPage}
          className={`mt-4 space-x-2 gap-4 px-4 py-2 bg-blue-300 cursor-pointer text-black rounded-lg ${!prevPage ? "opacity-50  cursor-not-allowed" : ""}`}
        >
          Previous
        </button>
        <button
        className={`mt-4 space-x-2 gap-4 px-4 py-2 bg-blue-300 cursor-pointer text-black rounded-lg ${!nextPage ? "opacity-50  cursor-not-allowed" : ""}`}
          onClick={() => setCurrentPage(nextPage)}
          disabled={!nextPage}
        >
          Next
        </button>
      </div>

    </div>
  );
}
