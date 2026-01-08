"use client";
import React, {  useState } from "react";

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
import { Cross, CrossIcon, Pencil, Plus, Trash2 } from "lucide-react";
import { RxCross2 } from "react-icons/rx";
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
import Link from "next/link";
import usePackgeData from "@/CustomHock/usePackgeData";
import AddPackageModal from "@/Component/AddPackageModal";
import {
  useDeletePackageMutation,
  useGetPackagesQuery,
} from "@/Slices/ApiSlices/ApiSlices";
import { toast } from "react-toastify";
import UpdatePackage from "./UpdatePackage";
import { Package } from "@/interfaces/interface";

export default function ManagePackge() {
  const { data: packageData } = useGetPackagesQuery();
  console.log(packageData);
  const [deletePackage, { isLoading, isSuccess }] = useDeletePackageMutation();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [updateModal, setUpdate] = useState(false);
  const [selectedData, setSeletcedData] = useState<Package>({
    name: "",
    description: "",
    features: [],
    price: 0,
    duration_in_days: 0,
    experience_limit: 0,
  });
  const packageDelete = async (id: number | string | undefined) => {
    try {
      const res = await deletePackage(id).unwrap();
      console.log("Delete success:", res);
      toast.success("Done");
    } catch (err) {
      toast.error("somthing is worng");
    }
  };

  return (
    <div>
      <div className="flex w-full  flex-row justify-between mt-10 px-10">
        <p className="text-3xl font-bold">Manage Packages</p>
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="gap-2 bg-[#EFBF04] hover:bg-[#d4a800]"
        >
          <Plus className="w-5 h-5" />
          Add Package
        </Button>
      </div>
      <div>
        <div className="overflow-x-auto p-8 border  border-black/20 rounded-2xl mx-10 py-3 mt-8">
          <Table>
            <TableHeader>
              <TableRow className="border-none">
                <TableHead className="text-gray-700 text-xl font-bold">
                  Packages
                </TableHead>
                <TableHead className="text-gray-700  text-xl font-bold">
                  Price
                </TableHead>
                <TableHead className="text-gray-700 text-xl font-bold">
                  Description
                </TableHead>
                <TableHead className="text-gray-700 text-xl font-bold">
                  Features
                </TableHead>
                <TableHead className="text-gray-700 text-xl font-bold">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {packageData?.results.map((pkg, index) => (
                <TableRow
                  key={pkg.id}
                  className="border-b  border-gray-200 hover:bg-blue-50 transition"
                >
                  <TableCell className="font-normal w-[200px] text-xl ">
                    {" "}
                    <span className="font-bold">{index + 1}.</span> {pkg.name}
                  </TableCell>
                  <TableCell className="text-gray-600  w-[100px] text-xl">
                    {pkg.price}
                  </TableCell>
                  <TableCell className="text-xl w-[400px]  text-[#000000]">
                    {pkg.description}
                  </TableCell>
                  <TableCell className="text-xl  mx-auto w-[100px] ">
                    {pkg?.features?.map((item, index) => (
                      <li className="text-xl" key={index}>
                        {item.title}
                      </li>
                    ))}
                  </TableCell>

                  <TableCell className="w-[100px]">
                    <div className="flex justify-start gap-2">
                      <Button
                        onClick={() => {
                          console.log("selected id " , pkg)
                          setSeletcedData(pkg);
                          setUpdate(true);
                        }}
                        className="px-2 border rounded-xl flex flex-row justify-center items-center border-green-700"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Dialog>
                        <form>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="hover:bg-red-100 cursor-pointer border border-gray-500 rounded-xl text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                            {/* <Button >Open Dialog</Button> */}
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px] flex border-radius-[20px] flex-col gap-6 bg-white">
                            <DialogHeader>
                              <DialogTitle className="text-3xl">
                                Delete Package ?
                              </DialogTitle>
                              <DialogDescription className="text-sm py-3 text-gray-600">
                                Are you sure you want to delete this package?
                              </DialogDescription>
                            </DialogHeader>

                            <DialogFooter className="flex flex-row w-fit justify-start">
                              <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                              </DialogClose>
                              <Button
                                onClick={() => packageDelete(pkg.id)}
                                className="bg-[#ED0000] text-white"
                                type="submit"
                              >
                                {isLoading ? "Deleteing...." : " Delete"}
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </form>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <AddPackageModal
          open={isAddModalOpen}
          onOpenChange={setIsAddModalOpen}
        />
      </div>
      <UpdatePackage
        open={updateModal}
        onOpenChange={setUpdate}
        pkgInfo={selectedData}
      ></UpdatePackage>
    </div>
  );
}
