"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/Component/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/Component/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/Component/ui/field";
import { Input } from "@/Component/ui/input";
import { cn } from "@/lib/data";
import { BsEye } from "react-icons/bs";
import { GoEye, GoEyeClosed } from "react-icons/go";
import { useState } from "react";

import LogoImage from "../../../public/logo.svg";
import Image from "next/image";
import BgImage1 from "../../../public/Ellipse 68.svg";
import BgImage2 from "../../../public/Rectangle 5769.svg";
import BgImage3 from "../../../public/Rectangle 5770.svg";
import { useForgotPasswordMutation } from "@/Slices/ApiSlices/ApiSlices";
import { useDispatch } from "react-redux";
import { redirect, useRouter } from "next/navigation";
import { AppDispatch } from "@/store/store";
import { newEmail } from "@/Slices/forgotPassword/email_slice";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export default function page() {
  const router = useRouter();
  const [forgotPassword] = useForgotPasswordMutation();
  const [error, setError] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      // Call the mutation and wait for it
      const result = await forgotPassword(data).unwrap();

      // If we reach here → request was successful (2xx status)
      console.log("Success response:", result);
      dispatch(newEmail(data));
      toast.success("Password reset link sent!", {
        description: "Check your email for further instructions.",
      });
      router.push("/otp");
    } catch (err: any) {
      console.log("Mutation failed:", err);

      if (err?.status) {
        // HTTP error from server (e.g. 400, 404, 500)
        const status = err.status;

        if (status === 404) {
          setError("No account found with this email.");
        } else if (status === 429) {
          setError("Too many requests. Please try again later.");
        } else if (status >= 500) {
          setError("Server error. Please try again later.");
        } else if (err.data?.message) {
          setError(err.data.message);
        }
      } else if (err.message) {
        setError(err.message);
      }
    }
  }

  return (
    <div className=" mx-auto border-none w-full lg:max-w-3/4 lg:my-11 lg:grid grid-cols-2 ">
      <div className="px-12">
        <div className="flex flex-col gap-12">
          <div>
            <Image
              className="mx-auto"
              height={251}
              width={251}
              src={LogoImage}
              alt="logo Image"
            ></Image>
            <p className="font-bold text-5xl text-center">Forget Password</p>
            <p className=" text-2xl text-center text-[#000000] py-2">
              Please enter the email used to create your account
            </p>
          </div>

          <form
            id="form-rhf-input"
            className="flex flex-col py-10 justify-center border-none gap-10"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <input
                      {...field}
                      id="form-rhf-input-username"
                      aria-invalid={fieldState.invalid}
                      placeholder="Email "
                      autoComplete="email"
                      className={cn(
                        "border-0 border-b-2 rounded-none w-full   ring-0 outline-0 pb-2 text-lg",
                        fieldState.error
                          ? "border-b-red-500"
                          : "border-b-black/50",
                        "focus:border-b-black/65 pl-0 transition-colors"
                      )}
                    />

                    {fieldState.invalid && (
                      <FieldError
                        className="text-red-600"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
              {error && <p className="text-start text-red-400 py-3">{error}</p>}
            </div>
          </form>
        </div>

        <CardFooter className="mt-10">
          <Field orientation="horizontal">
            <Button
              type="submit"
              form="form-rhf-input"
              className="btn w-80 hover:bg-amber-300 h-14 mx-auto cursor-pointer text-white  bg-[#EFBF04]"
            >
              Continue
            </Button>
          </Field>
        </CardFooter>
      </div>

      <div className="bg-linear-to-b relative hidden lg:flex overflow-hidden from-[#FFA202] to-[#FE7000]">
        <Image
          className="absolute w-2xs h-2xs overflow-hidden left-0"
          height={100}
          width={100}
          src={BgImage1}
          alt="image"
        ></Image>
        <Image
          className="absolute w-2xs h-2xs overflow-hidden right-0"
          height={100}
          width={100}
          src={BgImage2}
          alt="image"
        ></Image>
        <Image
          className="absolute w-2xs h-2xs overflow-hidden bottom-0 right-0"
          height={100}
          width={100}
          src={BgImage3}
          alt="image"
        ></Image>
      </div>
    </div>
  );
}
