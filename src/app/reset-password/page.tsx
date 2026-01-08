"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/Component/ui/button";
import { Input } from "@/Component/ui/input";
import { cn } from "@/lib/data";
import { GoEye, GoEyeClosed } from "react-icons/go";
import Image from "next/image";
import { toast } from "sonner"; // sonner ব্যবহার করো (react-toastify না)

import LogoImage from "../../../public/logo.svg";
import BgImage1 from "../../../public/Ellipse 68.svg";
import BgImage2 from "../../../public/Rectangle 5769.svg";
import BgImage3 from "../../../public/Rectangle 5770.svg";
import { useNewPasswordMutation } from "@/Slices/ApiSlices/ApiSlices";
import { deleteCookie } from "@/lib/localStorage";

// সঠিক Zod Schema
const formSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Must contain at least one special character (!@#$%^&*)"
      ),

    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], 
  });

type FormData = z.infer<typeof formSchema>;

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, { isLoading }] = useNewPasswordMutation();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await newPassword({
        password: data.newPassword,
        c_password: data.confirmPassword,
      }).unwrap();

      toast.success("Password changed successfully!");
      deleteCookie("accessToken")
      // localStorage.removeItem("accessToken");
      router.push("/");
    } catch (err: any) {
      const message = err.data?.message || "Failed to reset password";
      toast.error("Error", { description: message });
    }
  };

  return (
    <div className="mx-auto w-full lg:max-w-3/4 lg:my-11 lg:grid grid-cols-2">
      <div className="px-12 py-8">
        <div className="flex flex-col gap-12">
          <div className="text-center">
            <Image
              className="mx-auto"
              height={251}
              width={251}
              src={LogoImage}
              alt="Logo"
            />
            <h1 className="text-5xl font-bold mt-6">Reset Password</h1>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
            {/* New Password */}
            <div className="relative">
              <Input
                {...register("newPassword")}
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                className={cn(
                  "border-0 border-b-2 rounded-none pb-2 text-lg pr-12",
                  errors.newPassword
                    ? "border-b-red-500"
                    : "border-b-black/50 focus:border-b-black"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-2 text-xl"
              >
                {showPassword ? <GoEyeClosed /> : <GoEye />}
              </button>
              {errors.newPassword && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Input
                {...register("confirmPassword")}
                type={showPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className={cn(
                  "border-0 border-b-2 rounded-none pb-2 text-lg pr-12",
                  errors.confirmPassword
                    ? "border-b-red-500"
                    : "border-b-black/50 focus:border-b-black"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-2 text-xl"
              >
                {showPassword ? <GoEyeClosed /> : <GoEye />}
              </button>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-80 h-14 mx-auto block text-white bg-[#EFBF04] hover:bg-amber-500 text-lg font-medium"
            >
              {isLoading ? "Saving..." : "Done"}
            </Button>
          </form>
        </div>
      </div>

      {/* Right Side Background */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-b from-[#FFA202] to-[#FE7000]">
        <Image
          src={BgImage1}
          alt=""
          className="absolute left-0 top-10 w-32 h-32"
        />
        <Image
          src={BgImage2}
          alt=""
          className="absolute right-0 top-20 w-40 h-40"
        />
        <Image
          src={BgImage3}
          alt=""
          className="absolute bottom-0 right-0 w-48 h-48"
        />
      </div>
    </div>
  );
}
