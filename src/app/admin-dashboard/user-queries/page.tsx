"use client";
import ManageUserProfiles from "@/Component/Queries/ManageUserProfiles";
import UserQueries from "@/Component/Queries/UserQueries";
import { useState } from "react";

export default function page() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All status");

  const [status, setStatus] = useState("");
  return (
    <div className="px-4 md:px-16">
      <UserQueries
        searchQuery={searchQuery}
        user={true}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      ></UserQueries>
      <ManageUserProfiles
        status={statusFilter}
        searchEmail={searchQuery}
      ></ManageUserProfiles>
    </div>
  );
}
