"use client";
import { MdKeyboardArrowDown } from "react-icons/md";
import AnalyticsCard from "./AnalyticsCard";
import { TfiWallet } from "react-icons/tfi";
import { PiUsersLight } from "react-icons/pi";
import { GoPackage } from "react-icons/go";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IOverviewCard } from "@/interfaces/interface";
import RevenueGroth from "./Chart/RevenueGroth";
import Subscriptions from "./Chart/Subscriptions";
import ActivityCard from "./ActivityCard";
import {
  useGetReveneuQuery,
  useGetStatsQuery,
} from "@/Slices/ApiSlices/ApiSlices";
import { useState } from "react";
import { useLazyGetProductByIdQuery } from "@/Slices/ApiSlices/conciergeApi";

export default function DashboardComponent() {
  const [productId, setProductId] = useState<number>(5);

  // const {data } = useGetReveneuQuery()
  const { data } = useGetStatsQuery();
 
  return (
    <div className="relative">
      {/* analytics card  */}
      <AnalyticsCard
        monthlyRevenue={data?.monthly_revenue}
        totalUsers={data?.total_users}
        activePackages={data?.active_packages}
      />

      {/* Revenue Growth */}

      <div className="lg:grid lg:grid-cols-2 px-12 gap-4 py-20">
        <RevenueGroth></RevenueGroth>
        <Subscriptions info={data?.package_percentages || []}></Subscriptions>
      </div>

      <div>
        <ActivityCard></ActivityCard>
      </div>
    </div>
  );
}
