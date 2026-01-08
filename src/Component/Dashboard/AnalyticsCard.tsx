// components/AnalyticsCard.tsx
import { TfiWallet } from "react-icons/tfi";
import { PiUsersLight } from "react-icons/pi";
import { GoPackage } from "react-icons/go";
import { IoIosNotificationsOutline } from "react-icons/io";
import { useUserQuery } from "@/Slices/ApiSlices/ApiSlices";

interface AnalyticsCardProps {
  monthlyRevenue?: number | string;
  totalUsers?: number;
  activePackages?: number;
}

export default function AnalyticsCard({
  monthlyRevenue,
  totalUsers,
  activePackages,
}: AnalyticsCardProps) {
  const { data: userData } = useUserQuery();
  const isSuperAdmin = userData?.user?.role === "superadmin";

  return (
    <div className="md:grid flex flex-col md:grid-cols-2 lg:grid-cols-4 gap-8 justify-between pt-10 px-16">
      {isSuperAdmin && (
        <div className="flex flex-row px-10 py-4 rounded-xl w-full justify-between items-center shadow-[0_5px_10px_#25CBC2]">
          <div>
            <p className="md:text-2xl font-semibold text-xl py-2">Monthly Revenue</p>
            <p className="text-3xl font-semibold text-[#25CBC2]">
              ${monthlyRevenue?.toLocaleString() || "0"}
            </p>
          </div>
          <div className="text-3xl text-[#25CBC2]">
            <TfiWallet />
          </div>
        </div>
      )}

      {/* Total Users */}
      <div className="flex flex-row px-10 py-4 rounded-xl w-full justify-between items-center shadow-[0_5px_10px_#337535]">
        <div>
          <p className="md:text-2xl font-semibold text-xl py-2">Total Users</p>
          <p className="text-3xl font-semibold text-[#337535]">
            {totalUsers?.toLocaleString() || "0"}
          </p>
        </div>
        <div className="text-3xl text-[#337535]">
          <PiUsersLight />
        </div>
      </div>

      {/* Active Packages */}
      <div className="flex flex-row px-10 py-4 rounded-xl w-full justify-between items-center shadow-[0_5px_10px_#AF62CD]">
        <div>
          <p className="md:text-2xl font-semibold text-xl py-2">Active Packages</p>
          <p className="text-3xl font-semibold text-[#AF62CD]">
            {activePackages || "0"}
          </p>
        </div>
        <div className="text-3xl text-[#AF62CD]">
          <GoPackage />
        </div>
      </div>

      {/* Notification Sent */}
      <div className="flex flex-row px-10 py-4 rounded-xl w-full justify-between items-center shadow-[0_5px_10px_#007AFF]">
        <div>
          <p className="md:text-2xl font-semibold text-xl py-2">Notification Sent</p>
          <p className="text-3xl font-semibold text-[#007AFF]">20</p>
        </div>
        <div className="text-3xl text-[#007AFF]">
          <IoIosNotificationsOutline />
        </div>
      </div>
    </div>
  );
}