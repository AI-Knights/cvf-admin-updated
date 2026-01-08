// components/reward/RewardTable.tsx
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Component/ui/table";
import { Checkbox } from "@/Component/ui/checkbox";
import { format } from "date-fns";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/Component/ui/pagination";
import { User } from "@/interfaces/interface";


interface RewardTableProps {
  data: User[] ;
  selectedIds: Set<number>;
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>;
  currentPage: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  pageSize?: number; // optional, default 10
}

const PAGE_SIZE = 10;

export default function RewardTable({
  data,
  selectedIds,
  setSelectedIds,
  currentPage,
  totalCount,
  onPageChange,
  pageSize = PAGE_SIZE,
}: RewardTableProps) {
  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // const toggleSelectAll = () => {
  //   if (data.length === 0) return;

  //   const allSelected = data.every((item) => selectedIds.has(item.id));
  //   if (allSelected) {
  //     setSelectedIds((prev) => {
  //       const next = new Set(prev);
  //       data.forEach((item) => next.delete(item.id));
  //       return next;
  //     });
  //   } else {
  //     setSelectedIds((prev) => {
  //       const next = new Set(prev);
  //       data.forEach((item) => next.add(item.id));
  //       return next;
  //     });
  //   }
  // };

  const getStatusBadge = (status: string | null | undefined) => {
    switch (status?.toUpperCase()) {
      case "APPROVED":
        return { text: "Approved", color: "bg-green-100 text-green-800" };
      case "REJECTED":
        return { text: "Rejected", color: "bg-red-100 text-red-800" };
      case "PENDING":
        return { text: "Pending", color: "bg-yellow-100 text-yellow-800" };
      default:
        return { text: "No Status", color: "bg-gray-100 text-gray-800" };
    }
  };

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto border rounded-2xl">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              {/* <TableHead className="w-12">
                <Checkbox
                  checked={data.length > 0 && data.every((item) => selectedIds.has(item.id))}
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead> */}
              <TableHead className="font-bold">Name</TableHead>
              <TableHead className="font-bold">Email</TableHead>
              <TableHead className="font-bold">Joined Date</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="font-bold">Package</TableHead>
              <TableHead className="font-bold">Experience Limit</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-10 text-gray-500">
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              data.map((item) => {
                const subscription = item.personal_profile?.subscription;
                const pkg = subscription?.package;
                // const statusInfo = getStatusBadge(subscription?.status);

                return (
                  <TableRow key={item.id} className="hover:bg-gray-50">
                    {/* <TableCell>
                      <Checkbox
                        checked={selectedIds.has(item.id)}
                        onCheckedChange={() => toggleSelect(item.id)}
                      />
                    </TableCell> */}
                    <TableCell className="font-medium">{item.username}</TableCell>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>
                      {format(new Date(item.date_joined), "dd MMM yyyy, h:mm a")}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${item.personal_profile?.subscription?.status ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800" }}`}
                      >
                        {item.personal_profile?.subscription?.status || "No "}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                        {item.personal_profile?.subscription?.package ? item.personal_profile?.subscription?.package.name  : "No Package"}
                      </span>
                    </TableCell>
                    <TableCell>
                      {pkg?.experience_limit !== null && pkg?.experience_limit !== undefined
                        ? pkg.experience_limit
                        : "-"}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                size="default"
              />
            </PaginationItem>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <PaginationItem key={pageNum}>
                  <PaginationLink
                    onClick={() => onPageChange(pageNum)}
                    isActive={currentPage === pageNum}
                    className="cursor-pointer"
                    size="default"
                  >
                    {pageNum}
                  </PaginationLink>
                </PaginationItem>
              );
            })}

            {totalPages > 5 && currentPage < totalPages - 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationNext
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                size="default"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination >
      )}
    </div>
  );
}