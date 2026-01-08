"use client";
import { redirect, usePathname } from "next/navigation";
import React, { useState } from "react";
import Sidebar from "../Sidebar";
import Image from "next/image";
import { MdKeyboardArrowDown } from "react-icons/md";
import { cn } from "@/lib/data";
import { FaBars } from "react-icons/fa";
import { Cross } from "lucide-react";
import { CiLogout } from "react-icons/ci";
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
import { Button } from "@/Component/ui/button";
import { toast } from "react-toastify";
import { clearItem } from "@/lib/localStorage";
import { useUserQuery } from "@/Slices/ApiSlices/ApiSlices";

export default function SidebarController({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showSideBar, setSideBar] = useState<boolean>(false);
  const [signOutModal, setSignOutModal] = useState(false);
  const { data } = useUserQuery();
  console.log(data?.profile);
  const pathname = usePathname();
  const noNavbar = pathname === "/sign-in";


  const logOut = () => {
    toast.success("sign out");
    clearItem();
    redirect("/");
  };

  if (!noNavbar) {
    return (
      <div className="lg:grid  h-screen  lg:grid-cols-12">
        <div className=" col-span-2 hidden lg:block">
          <Sidebar></Sidebar>
        </div>
        <div className="col-span-10 relative ">
          <div className="sticky z-50 top-0 backdrop-blur-2xl">
            <div className="flex flex-row justify-between items-center px-16 py-5">
              <div
                onClick={() => setSideBar(!showSideBar)}
                className="w-fit cursor-pointer lg:hidden"
              >
                <FaBars />{" "}
              </div>
              <div
                className={cn(
                  "absolute md:hidden bg-white z-50 left-0 top-0",
                  showSideBar ? "hidden" : "block"
                )}
              >
                <div
                  onClick={() => setSideBar(!showSideBar)}
                  className="rotate-45 absolute z-50 top-14 left-36 cursor-pointer"
                >
                  <Cross></Cross>
                </div>
                <Sidebar setSideBar={setSideBar}></Sidebar>
              </div>
              <h1>
                {" "}
                <p
                  className={cn(
                    "text-xs md:text-3xl font-bold",
                    pathname === "/" ? "flex" : "hidden"
                  )}
                >
                  Analytics Overview
                </p>
              </h1>
              <div
                onClick={() => setSignOutModal(!signOutModal)}
                className="flex cursor-pointer flex-row gap-2 w-fit items-center justify-center"
              >
                {data?.profile?.profile_picture ? (
                  <Image src={data.profile.profile_picture} className="rounded-full border bg-amber-800 h-12 w-12" height={50} width={50} alt="profile image" />
                ) : (
                  <div className="h-8 w-8 rounded-full flex flex-row justify-center items-center cursor-pointer bg-amber-100 ">
                    A
                  </div>
                )}
                <p className="text-xl font-semibold" >{data?.profile.name}</p>
                <MdKeyboardArrowDown />

                <Dialog>
                  <form>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className={cn(
                          "hover:bg-red-100 cursor-pointer border  rounded-xl text-red-600  right-20 bg-white  py-2 border-amber-300 shadow absolute opacity-0 -top-11/12  font-bold flex flex-row gap-2 items-center",
                          signOutModal && "top-16 opacity-90"
                        )}
                      >
                        {/* <Trash2 /> */}
                        <div className="flex flex-row gap-2 px-4 text-start">
                          <CiLogout />
                          <p>Logout</p>
                        </div>
                      </Button>
                      {/* <Button >Open Dialog</Button> */}
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] bg-white">
                      <DialogHeader>
                        <DialogTitle className="text-3xl">Logout</DialogTitle>
                        <DialogDescription className="text-lg py-4 text-gray-600">
                          Are you sure you want to logout?
                        </DialogDescription>
                      </DialogHeader>

                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button
                            onClick={logOut}
                            className="bg-red-500 text-xl text-white"
                          >
                            Yes
                          </Button>
                        </DialogClose>
                        {/* <Button onClick={() => deleteUserProfile(user.id)} className="bg-[#ED0000] text-white" type="submit">Delete</Button> */}
                      </DialogFooter>
                    </DialogContent>
                  </form>
                </Dialog>
              </div>
            </div>
          </div>

          <div className="z-0">{children}</div>
        </div>
      </div>
    );
  }

  return <div className=" h-screen">{children}</div>;
}
