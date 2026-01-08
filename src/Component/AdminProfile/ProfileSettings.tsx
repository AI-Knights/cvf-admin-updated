"use client";

import { useState } from "react";
import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/Component/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/Component/ui/card";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";
import { CiCamera } from "react-icons/ci";
import { FaCamera } from "react-icons/fa";
import {
  useUpdateUserMutation,
  useUserQuery,
  useUserUpdateMutation,
} from "@/Slices/ApiSlices/ApiSlices";
import UpdatePassword from "./updatePassword";

export default function ProfileSettings() {
  const [fullName, setFullName] = useState("");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [pic, setPic] = useState<string>("");
  const [userUpdate] = useUserUpdateMutation();
  const { data: user } = useUserQuery();
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(file);
        setPic(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateProfile = async () => {
    try {
      const formData = new FormData();
      if (profileImage && fullName) {
        formData.append("profile_picture", profileImage);
        formData.append("name", fullName);
      }
      const res = await userUpdate(formData);
      console.log(res, "user profile");
      toast.success("user info updated");
    } catch (e) {
      if (e instanceof Error) {
        toast.warning(e.message);
      }
    }
    console.log("Updating profile with name:", { name, image: profileImage });
  };

  return (
    <div className="min-h-screen bg-background p-2">
      <p className="text-xl py-2 md:text-3xl text-center font-bold">
        Profile Settings
      </p>
      <Card className="border-none p-0 shadow-none mx-auto">
        <CardHeader className="p-0">
          <CardTitle className="flex items-center">
            <div className="relative shadow  rounded-full w-44 h-44 mx-auto">
              {/* Avatar */}
              <Avatar className="w-44 h-44">
                <AvatarImage
                  src={
                    pic ||
                    user?.profile?.profile_picture ||
                    "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1199"
                  }
                  alt="Profile"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>

              {/* File input with + icon on top of the avatar */}
              <input
                type="file"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                id="file-upload"
              />
              {/* The "+" icon overlay */}
              <label
                htmlFor="file-upload"
                className="absolute right-0  top-32  flex flex-col justify-center items-center    rounded-full   cursor-pointer"
              >
                <div className="h-10 bg-white flex flex-col justify-center items-center hover:opacity-50 cursor-pointer rounded-full w-10">
                  <FaCamera />
                </div>
              </label>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="md:max-w-3/5 border-none mx-auto">
          {/* Profile Update Section */}
          <div>
            <label htmlFor="fullName" className="text-sm py-2 md:text-xl">
              Full Name
            </label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="border-black/10 p-6"
            />
            <div className="w-full flex flex-row justify-center items-center">
              <Button
                onClick={updateProfile}
                className="w-fit p-3 md:px-6 md:py-6 py-1 bg-black rounded-2xl font-normal mt-5 text-white cursor-pointer mx-auto"
              >
                Update Profile
              </Button>
            </div>
          </div>

          {/* Password Section */}
          <UpdatePassword></UpdatePassword>
        </CardContent>
      </Card>
    </div>
  );
}
