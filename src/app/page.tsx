"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as z from "zod";
import { useState } from "react";
import { GoEye, GoEyeClosed } from "react-icons/go";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/Component/ui/button";
import { cn } from "@/lib/data";
import LogoImage from "../../public/logo.svg";
import BgImage1 from "../../public/Ellipse 68.svg";
import BgImage2 from "../../public/Rectangle 5769.svg";
import BgImage3 from "../../public/Rectangle 5770.svg";
import { useAdminLoginMutation } from "@/Slices/ApiSlices/ApiSlices";
import { setLocalState } from "@/lib/localStorage";

// Zod Schema
const formSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(10, "Username must be at most 10 characters.")
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores allowed."),
  email: z.string().email("Please enter a valid email"),
  password: z
    .string()
    .min(3, "Password must be at least 3 characters.")
    .max(12, "Password must be at most 12 characters.")
});

type FormData = z.infer<typeof formSchema>;

export default function Page() {
  const [showPassword, setShowPassword] = useState(false); // false = hidden by default
  const [adminLogin, { isLoading }] = useAdminLoginMutation();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await adminLogin(data).unwrap();

      toast.success("Login successful!");
      setLocalState({
        accessToken: res?.access,
        refreshToken: res?.refresh,
        user: res?.user,
      });

      router.push("/admin-dashboard");
    } catch (err: any) {
      const message =
        err?.data?.message || err?.message || "Login failed. Please try again.";
      toast.error(message);
    }
  };

  return (
    <div className="mx-auto w-full lg:grid grid-cols-2 min-h-screen">
      <div className="px-12">
        <div className="flex flex-col gap-12">
          <div className="text-center">
            <Image
              src={LogoImage}
              alt="Logo"
              width={251}
              height={251}
              className="mx-auto"
            />
            <h1 className="text-5xl font-bold mt-6">Login</h1>
            <p className="text-2xl text-black/80 mt-2">Welcome back to Admin</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Username */}
            <div>
              <input
                {...register("username")}
                placeholder="Username"
                className={cn(
                  "w-full border-0 border-b-2 pb-2 text-lg outline-none transition-colors",
                  errors.username ? "border-b-red-500" : "border-b-black/50 focus:border-b-black"
                )}
              />
              {errors.username && (
                <p className="text-red-600 text-sm mt-1">{errors.username.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                {...register("email")}
                type="email"
                placeholder="Email"
                className={cn(
                  "w-full border-0 border-b-2 pb-2 text-lg outline-none transition-colors",
                  errors.email ? "border-b-red-500" : "border-b-black/50 focus:border-b-black"
                )}
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={cn(
                  "w-full border-0 border-b-2 pb-2 text-lg outline-none pr-10 transition-colors",
                  errors.password ? "border-b-red-500" : "border-b-black/50 focus:border-b-black"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-2 text-xl text-gray-600 hover:text-black"
              >
                {showPassword ? <GoEyeClosed /> : <GoEye />}
              </button>
              {errors.password && (
                <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link href="/forget-password" className="text-xl text-red-700 hover:text-red-500">
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-80 h-14 rounded-xl bg-[#EFBF04] hover:bg-amber-300 text-white font-medium text-lg disabled:opacity-70"
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Decorative Background */}
      <div className="hidden lg:block relative bg-gradient-to-b from-[#FFA202] to-[#FE7000] overflow-hidden">
        <Image src={BgImage1} alt="" width={100} height={100} className="absolute left-10 top-0 size-[500px]" />
        <Image src={BgImage2} alt="" width={100} height={100} className="absolute right-0 top-10 size-[400px]" />
        <Image src={BgImage3} alt="" width={100} height={100} className="absolute -bottom-10 -right-40 size-[600px]" />
      </div>
    </div>
  );
}