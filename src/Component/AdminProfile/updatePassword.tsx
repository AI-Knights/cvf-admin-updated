"use client";

import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { toast } from "react-toastify";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useChangePasswordMutation } from "@/Slices/ApiSlices/ApiSlices";

export default function UpdatePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [passwordNew, setPasswordNew] = useState("");
  const [retypePassword, setRetypePassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showRetype, setShowRetype] = useState(false);

  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const updatePassword = async () => {
    // Prevent double submission
    if (isLoading) return;

    // Client-side validation
    if (!currentPassword.trim()) {
      toast.warn("Please enter your current password.");
      return;
    }
    if (!passwordNew.trim()) {
      toast.warn("Please enter a new password.");
      return;
    }
    if (passwordNew.length < 8) {
      toast.warn("New password must be at least 8 characters long.");
      return;
    }
    if (passwordNew !== retypePassword) {
      toast.warn("New passwords do not match!");
      return;
    }
    if (passwordNew === currentPassword) {
      toast.warn("New password must be different from the current one.");
      return;
    }

    try {
      // Unwrap to get better error handling from RTK Query
      await changePassword({
        old_password: currentPassword,
        new_password: passwordNew,
        confirm_password: retypePassword,
      }).unwrap();

      toast.success("Password successfully updated!");

      // Reset form
      setCurrentPassword("");
      setPasswordNew("");
      setRetypePassword("");
      setShowCurrent(false);
      setShowNew(false);
      setShowRetype(false);
    } catch (error: any) {
      // Better error handling from API
      const message = error?.data?.message || error?.message || "Failed to update password. Please try again.";
      toast.error(message);
    }
  };

  return (
    <div>
      <div className="space-y-4 pt-4">
        <h3 className="text-xl md:text-3xl font-bold text-center">
          Password & Security
        </h3>

        {/* Current Password */}
        <div className="space-y-2">
          <label htmlFor="currentPassword" className="text-sm">
            Current Password
          </label>
          <div className="relative">
            <Input
              id="currentPassword"
              type={showCurrent ? "text" : "password"}
              className="border-black/10 p-6 pr-12"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              tabIndex={-1}
            >
              {showCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div className="space-y-2">
          <label htmlFor="passwordNew" className="text-sm">
            New Password
          </label>
          <div className="relative">
            <Input
              id="passwordNew"
              type={showNew ? "text" : "password"}
              className="border-black/10 p-6 pr-12"
              value={passwordNew}
              onChange={(e) => setPasswordNew(e.target.value)}
              placeholder="Enter new password"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              tabIndex={-1}
            >
              {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Re-type Password */}
        <div className="space-y-2">
          <label htmlFor="retypePassword" className="text-sm">
            Re-type New Password
          </label>
          <div className="relative">
            <Input
              id="retypePassword"
              type={showRetype ? "text" : "password"}
              className="border-black/10 p-6 pr-12"
              value={retypePassword}
              onChange={(e) => setRetypePassword(e.target.value)}
              placeholder="Confirm new password"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowRetype(!showRetype)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              tabIndex={-1}
            >
              {showRetype ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Update Button */}
        <div className="w-full flex flex-row justify-center items-center">
          <Button
            onClick={updatePassword}
            disabled={isLoading}
            className="w-fit p-3 md:px-6 md:py-6 py-1 bg-black rounded-2xl font-normal mt-5 text-white cursor-pointer mx-auto disabled:opacity-70 disabled:cursor-not-allowed transition-opacity"
          >
            {isLoading ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </div>
    </div>
  );
}