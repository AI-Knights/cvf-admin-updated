// components/concierge/UserQueries.tsx
"use client";

import { GoSearch } from "react-icons/go";
import { Input } from "@/Component/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Component/ui/select";

interface UserQueriesProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  statusFilter: string;
  user?: boolean;
  setStatusFilter: (value: string) => void;
}

export default function UserQueries({
  searchQuery,
  user,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
}: UserQueriesProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-4 border rounded-2xl">
      {/* Search */}
      <div>
        <p className="font-normal text-xl py-2">Search users</p>
        <div className="relative">
          <GoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Status Filter */}
      <div>
        <p className="font-normal text-xl py-2">Request Status</p>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-white">
            <SelectItem className="hover:bg-gray-50" value="All status">
              All Status
            </SelectItem>
            {user ? (
              <>
                <SelectItem className="hover:bg-gray-50" value="Active">
                  Active
                </SelectItem>
                <SelectItem className="hover:bg-gray-50" value="Inactive">
                  Inactive
                </SelectItem>
              </>
            ) : (
              <>
                <SelectItem className="hover:bg-gray-50" value="PENDING">
                  Pending
                </SelectItem>
                <SelectItem className="hover:bg-gray-50" value="APPROVED">
                  Approved
                </SelectItem>
                <SelectItem className="hover:bg-gray-50" value="REJECTED">
                  Rejected
                </SelectItem>
              </>
            )}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
