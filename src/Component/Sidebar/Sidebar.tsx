"use client"

import { LuLayoutDashboard } from "react-icons/lu";
import { TbUserQuestion } from "react-icons/tb";
import { LiaConciergeBellSolid } from "react-icons/lia";
import { CiGift } from "react-icons/ci";

import { usePathname } from 'next/navigation'
import { BsDash } from 'react-icons/bs'
import { PiUsersFourFill, PiUserSquare } from 'react-icons/pi'
import { GoPackage } from "react-icons/go";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import Link from "next/link";
import { User } from "lucide-react";
import { useUserQuery } from "@/Slices/ApiSlices/ApiSlices";


interface SidebarProps {
    setSideBar?: (value: boolean) => void;
}

export default function Sidebar({ setSideBar }: SidebarProps) {


    const navitems = [
        {
            path: '/admin-dashboard',
            name: 'Dashboard',
            icon: <LuLayoutDashboard />

        },
        {
            path: '/admin-dashboard/user-queries',
            name: 'User Information ',
            icon: <TbUserQuestion />

        },
        {
            path: '/admin-dashboard/packages',
            name: 'Packages',
            icon: <GoPackage />

        },
        {
            path: '/admin-dashboard/push-notification',
            name: 'Push Notification',
            icon: <IoIosNotificationsOutline />


        },

        {
            path: '/admin-dashboard/concierge-request',
            name: 'Concierge Request',
            icon: <LiaConciergeBellSolid />


        },
        {
            path: '/admin-dashboard/add-reward',
            name: 'Add Reward',
            icon: <CiGift />


        },
        {
            path: '/admin-dashboard/profile',
            name: 'Profile',
            icon: <FaRegUser />


        },

    ]

    const pathname = usePathname()
    // console.log(pathname)
    const { data } = useUserQuery();
    return (
        <div className='shadow bg-white h-screen fixed '>
            <p className="md:text-4xl text-xl pl-2 font-bold pt-12 md:px-12 pr-12 text-start md:text-center">Spondater</p>
            <nav>
                <ul className='flex flex-col gap-4 px-2 py-10'>
                    {
                        navitems?.map(((items, index) => (
                            <li onClick={() => {
                                if (setSideBar) {
                                    setSideBar(true);
                                }
                            }} className={` ${pathname == items?.path ? "text-[#EFBF04] bg-[#EFBF0433]" : "text-[#808080]"} flex hover:bg-[#EFBF0433] font-semibold hover:text-[#EFBF04] text-xl duration-200 flex-row items-center gap-2  py-2 px-1 rounded`} key={index}>
                                {/* <Image className='w-4 opacity-50 h-4' src={items.icon} alt={items.name} height={30} width={30} /> */}
                                <p className="text-2xl" >{items.icon}</p>
                                <Link href={items.path}>
                                    {items.name}
                                </Link>
                            </li>
                        )))
                    }
                    {
                        // Check if the role is "superadmin" (corrected the typo from "supperadmin" to "superadmin")
                        data?.user.role === "superadmin" && (
                            <li
                                onClick={() => {
                                    if (setSideBar) {
                                        setSideBar(true);
                                    }
                                }}
                                className={`${pathname == "/admin-dashboard/users"
                                    ? "text-[#EFBF04] bg-[#EFBF0433]"
                                    : "text-[#808080]"
                                    } flex hover:bg-[#EFBF0433] font-semibold hover:text-[#EFBF04] text-xl duration-200 flex-row items-center gap-2 py-2 px-1 rounded`}
                            >
                                {/* Icon */}
                                <p className="text-2xl">
                                    <PiUsersFourFill />
                                </p>
                                {/* Link to Users page */}
                                <Link href="/admin-dashboard/users">Users</Link>
                            </li>
                        )
}

                </ul>
            </nav>
        </div>
    )
}
