// app/admin/users/page.tsx
"use client";

import { useState, useMemo } from "react";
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
import { Input } from "@/Component/ui/input";
import { Label } from "@/Component/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/Component/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/Component/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/Component/ui/avatar";
import { Search, Pencil, Crown, Shield, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import {
  useGetUsersQuery,
  useRoleUpdateMutation,
} from "@/Slices/ApiSlices/ApiSlices";
import { User } from "@/interfaces/interface";

const roleConfig = {
  superadmin: { color: "bg-purple-100 text-purple-800", icon: Crown, label: "Super Admin" },
  moderator: { color: "bg-blue-100 text-blue-800", icon: Shield, label: "Moderator" },
  user: { color: "bg-gray-100 text-gray-800", icon: UserIcon, label: "User" },
} as const;

const ROLES = ["user", "moderator", "superadmin"] as const;

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>("");

const { data, isLoading, isError } = useGetUsersQuery(currentPage);

  const [roleUpdate, { isError: error, isLoading: updating }] = useRoleUpdateMutation()
  const users: User[] = data?.results || [];
  const totalCount = data?.count || 0;
  const totalPages = Math.ceil(totalCount as number / 10)  

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const handleRoleChange = async () => {
    if (!editingUser || !selectedRole) return;

    try {
      await roleUpdate({ role: selectedRole, userId: editingUser.id }).unwrap();
      toast.success(`Role updated to ${roleConfig[selectedRole as keyof typeof roleConfig].label}`);
      setIsEditOpen(false);
      setSelectedRole("");
    } catch (err: any) {
      toast.error(err?.data?.detail || "Failed to update role");
    }
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setSelectedRole(user.role.toLowerCase());
    setIsEditOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading users...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-600">
        Failed to load users
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto p-6 max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">User Management</h1>
            <p className="text-slate-600">Manage roles and permissions ({totalCount} users)</p>
          </div>

          {/* Search */}
          <div className="mb-6 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search by username or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white"
              />
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  <TableHead className="font-semibold">User</TableHead>
                  <TableHead className="font-semibold">Email</TableHead>
                  <TableHead className="font-semibold">Role</TableHead>
                  <TableHead className="font-semibold">Joined</TableHead>
                  <TableHead className="font-semibold text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-16 text-slate-500">
                      No users found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((user) => {
                    const roleKey = user.role.toLowerCase() as keyof typeof roleConfig;
                    const config = roleConfig[roleKey] || roleConfig.user;
                    const RoleIcon = config.icon;

                    return (
                      <TableRow key={user.id} className="hover:bg-slate-50 transition-colors">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={user.personal_profile?.profile_picture || ""} />
                              <AvatarFallback>
                                {user.username.slice(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{user.username}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-600">{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={`font-medium ${config.color}`}>
                            <RoleIcon className="w-3 h-3 mr-1" />
                            {config.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {new Date(user.date_joined).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="hover:bg-blue-100"
                              onClick={() => {
                                setEditingUser(user);
                                setIsEditOpen(true);
                              }}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>

                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            <div className="pagination-controls gap-6 flex justify-center items-center ">
              <button
                onClick={() => setCurrentPage(data?.previous ? (currentPage - 1) : currentPage)}
                disabled={!data?.previous}
                className={`mt-4 space-x-2 gap-4 px-4 py-2 bg-blue-300 cursor-pointer text-black rounded-lg ${!data?.previous ? "opacity-50  cursor-not-allowed" : ""}`}
              >
                Previous
              </button>
              <button
                className={`mt-4 space-x-2 gap-4 px-4 py-2 bg-blue-300 cursor-pointer text-black rounded-lg ${!data?.next ? "opacity-50  cursor-not-allowed" : ""}`}
                onClick={() => setCurrentPage(data?.next ? (currentPage + 1) : currentPage)}
                disabled={!data?.next}
              >
                Next
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Edit Role Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl">Change User Role</DialogTitle>
            <DialogDescription>
              Update role for <strong>{editingUser?.username}</strong>
            </DialogDescription>
          </DialogHeader>

          {editingUser && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={editingUser.personal_profile?.profile_picture || ""} />
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {editingUser.username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{editingUser.username}</p>
                  <p className="text-sm text-slate-600">{editingUser.email}</p>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="role" className="text-base font-medium">
                  Select New Role
                </Label>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger id="role" className="w-full h-12">
                    <SelectValue placeholder="Choose a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((role) => {
                      const config = roleConfig[role];
                      const Icon = config.icon;
                      return (
                        <SelectItem key={role} value={role}>
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4" />
                            {config.label}
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleRoleChange}
              disabled={updating || !selectedRole || selectedRole === editingUser?.role.toLowerCase()}
            >
              {updating ? "Updating..." : "Update Role"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}