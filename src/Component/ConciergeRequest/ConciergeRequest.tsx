// app/admin/concierge/page.tsx or components/concierge/ConciergeRequest.tsx
"use client";

import { useState } from "react";
import { useGetConciergeRequestsQuery } from "@/Slices/ApiSlices/conciergeApi";
import UserQueries from "../Queries/UserQueries";
import List from "../List/List";

export default function ConciergeRequest() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All status");

  const { data, isLoading, isFetching } = useGetConciergeRequestsQuery({
    search: searchQuery || undefined,
  });

  const requests = data?.results || [];

  // Filter by status
  const filteredRequests = statusFilter === "All status"
    ? requests
    : requests.filter((req) => req.status === statusFilter);
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold px-6 py-6">Concierge Request</h1>

      <UserQueries
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <div className="overflow-x-auto border border-black/45 rounded-2xl my-14 py-5 px-4">
        {isLoading || isFetching ? (
          <div className="text-center py-20 text-gray-500">
            Loading requests...
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="text-center py-20 text-3xl font-semibold text-gray-500">
            No requests found
          </div>
        ) : (
          <List data={filteredRequests} />
        )}
      </div>
    </div>
  );
}