"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Component/ui/table";
import { Badge } from "@/Component/ui/badge";
import { Button } from "@/Component/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Component/ui/dialog";
import { Input } from "@/Component/ui/input";
import { Label } from "@/Component/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Component/ui/select";
import { toast } from "sonner";
import {
  useGetPackagesQuery,
  useUpdateUserMutation,
} from "@/Slices/ApiSlices/ApiSlices";
import { User } from "@/interfaces/interface";

interface UserListProps {
  users: User[];
  deleteUserProfile?: (id: number | string | null) => void;
}

export default function UserList({ users, deleteUserProfile }: UserListProps) {
  const { data: packagesData } = useGetPackagesQuery();
  const [updateUser, { isLoading }] = useUpdateUserMutation();

  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const packages = packagesData?.results || [];

  const handleEditClick = (user: User) => {
    setEditingUser(user);
    setOpenEditDialog(true);
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingUser?.id) return;

    const formData = new FormData(e.currentTarget);

    const payload = {
      id: editingUser.id,
      username: (formData.get("username") as string).trim(),
      email: editingUser.email,
      // Send null if "No Package" selected
      package:
        formData.get("package") === "none"
          ? null
          : (formData.get("package") as string),
      
    };

    console.log(payload);
    try {
      await updateUser(payload).unwrap();
      toast.success("User updated successfully!");
      setOpenEditDialog(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update user");
    }
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow className="border-none">
            <TableHead className="font-bold">Name</TableHead>
            <TableHead className="font-bold">Email</TableHead>
            <TableHead className="font-bold">Package</TableHead>
            <TableHead className="font-bold">Status</TableHead>
            <TableHead className="font-bold">Queries</TableHead>
            <TableHead className="font-bold">Join Date</TableHead>
            <TableHead className="font-bold text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center py-12 text-gray-500"
              >
                No users found
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => (
              <TableRow
                key={user.id}
                className="hover:bg-blue-50 transition-colors"
              >
                <TableCell className="font-medium">{user.username}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Badge variant="secondary">
                    {user.personal_profile?.subscription?.package?.name ||
                      "No Package"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={
                      user?.personal_profile?.subscription?.status
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }
                  >
                    {user?.personal_profile?.subscription?.status
                      ? "Active"
                      : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-center">
                  {user.personal_profile?.experience_status?.experiences_used ??
                    "0"}
                </TableCell>
                <TableCell>
                  {user.date_joined
                    ? new Date(user.date_joined).toLocaleDateString()
                    : "-"}
                </TableCell>
                <TableCell>
                  <div className="flex justify-center gap-3">
                    {/* Edit Button */}
                    <Button
                      onClick={() => handleEditClick(user)}
                      variant="outline"
                      size="icon"
                      className="hover:bg-blue-50"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>

                    {/* Delete Button */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          className="hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-white">
                        <DialogHeader>
                          <DialogTitle>Delete User</DialogTitle>
                          <DialogDescription>
                            Are you sure you want to delete{" "}
                            <strong>{user.username}</strong>? This action cannot
                            be undone.
                          </DialogDescription>
                        </DialogHeader>
                        <DialogFooter className="gap-3">
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>
                          <Button
                            onClick={() => deleteUserProfile?.(user.id)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            Delete User
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Edit Dialog - FULLY FIXED & ERROR-FREE */}
      <Dialog open={openEditDialog} onOpenChange={setOpenEditDialog}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl">Edit User Profile</DialogTitle>
            <DialogDescription>
              Update username, package, and subscription status
            </DialogDescription>
          </DialogHeader>

          {editingUser && (
            <form onSubmit={handleUpdate} className="space-y-5">
              {/* Username */}
              <div className="space-y-2">
                <Label htmlFor="username">Name</Label>
                <Input
                  id="username"
                  name="username"
                  defaultValue={editingUser.username}
                  required
                  placeholder="Enter username"
                />
              </div>

              {/* Email (Read-only) */}
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  value={editingUser.email}
                  disabled
                  className="bg-gray-100 cursor-not-allowed"
                />
              </div>

              {/* Package - FIXED: no empty value */}
              <div className="space-y-2">
                <Label htmlFor="package">Package</Label>
                <Select
                  name="package"
                  defaultValue={
                    editingUser.personal_profile?.subscription?.package?.name ||
                    "none"
                  }
                >
                  <SelectTrigger id="package">
                    <SelectValue placeholder="No Package" />
                  </SelectTrigger>
                  <SelectContent className="bg-white" >
                    <SelectItem value="none">No Package</SelectItem>
                    {packages.map((pkg) => (
                      <SelectItem key={pkg.id} value={pkg.name}>
                        {pkg.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

            
              <DialogFooter className="gap-3 pt-4">
                <DialogClose asChild>
                  <Button type="button" variant="outline" disabled={isLoading}>
                    Cancel
                  </Button>
                </DialogClose>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
