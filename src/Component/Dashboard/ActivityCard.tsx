"use client";
import { useGetActivityQuery } from "@/Slices/ApiSlices/ApiSlices";

import { BsActivity } from "react-icons/bs";

export default function ActivityCard() {
  const { data, isLoading } = useGetActivityQuery();

  return (
    <div className="mx-10 px-8 py-6 border  border-black/50 rounded-2xl ">
      <div className="flex flex-row sticky top-8 items-center gap-6 text-3xl ">
        <BsActivity />
        <p className="text-xs md:text-3xl font-bold">Recent Activities</p>
      </div>
      <div className="pt-4">
        {isLoading ? (
         <p>Loading...</p>
        ) : (
          data?.results.map((item, index) => (
            <div
              className="flex flex-col   border-b-2 gap-0.5 border-black/10 py-2"
              key={index}
            >
              <p className="text-xs md:text-3xl">{item.description}</p>
              <p className="text-xs md:text-xl text-black/60">
                {item.timesince}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
