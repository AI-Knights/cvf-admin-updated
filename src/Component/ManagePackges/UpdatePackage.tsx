// components/AddPackageModal.tsx
"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, X } from "lucide-react";
import { toast } from "react-toastify";
import { DialogProps } from "@radix-ui/react-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/Component/ui/dialog";
import { Button } from "@/Component/ui/button";
import usePackgeData from "@/CustomHock/usePackgeData";
import { useEffect } from "react";
import Link from "next/link";
import { Package } from "@/interfaces/interface";
import { useUpdatePackageMutation } from "@/Slices/ApiSlices/ApiSlices";
import { PackageFormData, updatePackageSchema } from "@/validation/Validation";


interface updatePackage extends DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pkgInfo: Package;
}

export default function UpdatePackage({
  open,
  onOpenChange,
  pkgInfo,
}: updatePackage) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PackageFormData>({
    resolver: zodResolver(updatePackageSchema),
    defaultValues: {
      id: 0,
      name: "",
      price: "",
      description: "",
      experience_limit: 0,
      duration_in_days: 1,
      features: [{ title: "" }],
    },
  });

  const [updatePackage, { isLoading, isSuccess }] = useUpdatePackageMutation();

  useEffect(() => {
    if (pkgInfo && open) {
      reset({
        id: pkgInfo.id,
        name: pkgInfo.name ?? "",
        price: String(pkgInfo.price ?? ""),
        description: pkgInfo.description ?? "",
        experience_limit: pkgInfo.experience_limit ?? 0,
        duration_in_days: pkgInfo.duration_in_days ?? 30,
        features: pkgInfo.features?.length
          ? pkgInfo.features.map((f) => ({ title: f.title ?? "" }))
          : [{ title: "" }],
      });
    }
  }, [pkgInfo, open, reset]);
  const { fields, append, remove } = useFieldArray({
    control,
    name: "features",
  });

  const onSubmit = async (data: Package) => {
    console.log("Submitted:", data);
    try {
      const res = await updatePackage(data).unwrap();
      console.log(res);
      toast.success("package updated");
      onOpenChange(false)
    } catch (e) {
      console.log(e);
      toast.error("something is wrong ");
    }
  };

  useEffect(() => {
    if (!open) {
      reset();
    }
  }, [open, reset]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Update Package</DialogTitle>
          <DialogDescription>
            Edit your package with valid information{" "}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Name & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Package Name
              </label>
              <input
                {...register("name")}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (Monthly)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-2.5 text-gray-600 font-medium">
                  $
                </span>
                <input
                  {...register("price")}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="199.99"
                />
              </div>
              {errors.price && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.price.message}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              {...register("description")}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* experience_limit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Experience Limit
              </label>
              <input
                type="number"
                {...register("experience_limit", { valueAsNumber: true })}
                placeholder="Limit"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
              {errors.experience_limit && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.experience_limit.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration Days
              </label>
              <div className="relative">
                <input
                  type="number"
                  {...register("duration_in_days", { valueAsNumber: true })}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="duration"
                />
              </div>
              {errors.duration_in_days && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.duration_in_days.message}
                </p>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <label className="block text-base font-semibold text-gray-800">
              Features
            </label>
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center relative gap-2">
                <div className="flex flex-col gap-1 w-full">
                  <input
                    {...register(`features.${index}.title`)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg  outline-none transition font-medium"
                    placeholder="e.g., Unlimited Users"
                  />
                  <div>
                    {errors.features?.[index]?.title && (
                      <p className="text-sm text-red-600">
                        {errors.features[index]?.title?.message}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="p-2 cursor-pointer right-0 absolute top-1 hover:bg-red-50 rounded-lg transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex justify-between gap-3 pt-6 border-t border-gray-200">
            <div />
            <div className="flex flex-row w-full justify-between ">
              <button
                type="button"
                onClick={() => append({ title: "" })}
                className="flex text-[#D9AE05] cursor-pointer items-center gap-1 px-4 py-2 text-sm "
              >
                <Plus className="h-4 w-4 " /> Add Feature
              </button>
              <div className="w-fit flex flex-row gap-4">
                <Link
                  href="/admin-dashboard/packages"
                  className="px-6 py-2.5 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold shadow-md"
                >
                  {"Update"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
