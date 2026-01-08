// components/concierge/List.tsx
"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/Component/ui/table";
import { Badge } from "@/Component/ui/badge";
import { Button } from "@/Component/ui/button";
import { Check, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/Component/ui/dialog";
import { Avatar, AvatarFallback } from "@/Component/ui/avatar";

import { ConciergeRequest } from "@/types/concierge.type";
import { toast } from "sonner";
import { format } from "date-fns";
import { useApproveConciergeRequestMutation } from "@/Slices/ApiSlices/conciergeApi";

interface ListProps {
  data: ConciergeRequest[];
}

export default function List({ data }: ListProps) {
  const [approveRequest, { isLoading }] = useApproveConciergeRequestMutation();

 const handleApprove = async (request: ConciergeRequest) => {
    console.log(request)
    const {email, id, phone_number,request_date} =request
  try {
    await approveRequest({id: id, email: email, phone_number: phone_number, request_date: request_date}).unwrap();
    toast.success("Request approved successfully!");
  } catch (err: any) {
    toast.error(err?.data?.[0] || "Failed to approve");
  }
};

console.log("data ------- : " , data);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "APPROVED":
        return "bg-green-100 text-green-800";
      case "REJECTED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-none">
          <TableHead className="font-bold">Name</TableHead>
          <TableHead className="font-bold">Email</TableHead>
          <TableHead className="font-bold">Package</TableHead>
          <TableHead className="font-bold">Status</TableHead>
          <TableHead className="font-bold">Phone</TableHead>
          <TableHead className="font-bold">Date</TableHead>
          <TableHead className="font-bold text-center">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-10 text-gray-500">
              No requests found
            </TableCell>
          </TableRow>
        ) : (
          data.map((req) => (
            <TableRow key={req.id} className="hover:bg-gray-50">
              <TableCell className="font-medium">{req.name ? req.name : "unknown"}</TableCell>
              <TableCell>{req.email}</TableCell>
              <TableCell>
                <Badge className="bg-purple-100 text-purple-800">{req.package ? req.package : "No Package"}</Badge>
              </TableCell>
              <TableCell>
                <Badge className={getStatusBadge(req.status ? req.status : "")}>
                  {req.status}
                </Badge>
              </TableCell>
              <TableCell>{req.phone_number || "-"}</TableCell>
              <TableCell>{format(new Date(req.request_date), "PP")}</TableCell>

              <TableCell>
                <div className="flex justify-center gap-2">
                  {/* View Details */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg bg-white">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-bold">Request Details</DialogTitle>
                        <p className="text-sm text-gray-500">Review the concierge service request details</p>
                      </DialogHeader>

                      <div className="space-y-6 py-6">
                        {/* User Info */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-10 w-10 bg-gray-200">
                              <AvatarFallback>{ req.name ? req.name[0] : "A"}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm text-gray-500">User name</p>
                              <p className="font-medium">{req.name}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <Avatar className="h-10 w-10 bg-gray-200">
                              <AvatarFallback>@</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm text-gray-500">Email Address</p>
                              <p className="font-medium">{req.email}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <Avatar className="h-10 w-10 bg-gray-200">
                              <AvatarFallback>P</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm text-gray-500">Phone number</p>
                              <p className="font-medium">{req.phone_number || "N/A"}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <Avatar className="h-10 w-10 bg-gray-200">
                              <AvatarFallback>Box</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm text-gray-500">Package Type</p>
                              <p className="font-medium">{req.package}</p>
                            </div>
                          </div>
                        </div>

                        {/* Special Request */}
                        <div className="p-4 bg-gray-50 rounded-lg border">
                          <p className="font-medium mb-2">Special Request</p>
                          <p className="text-gray-700">
                            {req.special_note || "No special request"}
                          </p>
                        </div>

                        {/* Current Status */}
                        <div>
                          <p className="text-sm font-medium text-gray-600 mb-2">Current Status</p>
                          <Badge className={getStatusBadge( req.status ? req.status : "")}>
                            {req.status}
                          </Badge>
                        </div>
                      </div>

                      <DialogFooter>
                        {req.status === "PENDING" ? (
                          <Button
                            onClick={() => handleApprove(req)}
                            disabled={isLoading}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            {isLoading ? "Approving..." : "Accept"}
                          </Button>
                        ) : (
                          <DialogClose asChild>
                            <Button variant="outline">Close</Button>
                          </DialogClose>
                        )}
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  {req.status === "PENDING" && (
                    <Button
                      onClick={() => handleApprove(req)}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}