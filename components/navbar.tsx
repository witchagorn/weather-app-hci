'use client'
import { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { $province, SearchProvince } from "@/stores/search-province";
import { useStore } from "@nanostores/react";
import {
  SearchIcon,
} from "@/components/icons";
import dayjs from 'dayjs';

export const useCurrentTime = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);
  return now;
};

export const Navbar = () => {
  const province = useStore($province);
  const now = useCurrentTime();
  const formattedTime = dayjs(now).format('dddd, MMMM D, YYYY • hh:mm A');

  const handleKeyDown = (event:any) => {
    if (event.key === 'Enter') {
      SearchProvince()
    }
  };

  const searchInput = (
    <Input
      onChange={(e) => $province.set(e.target.value)}
      onKeyDown={handleKeyDown}
      aria-label="Search"
      classNames={{
        inputWrapper: "bg-default-100 py-8",
        input: "text-sm",
      }}
      className=""
      endContent={
        <Button onPress={() => SearchProvince()} size="md" className="button-search absolute right-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#338EF7] to-[#AE7EDE] hover:from-blue-600 hover:to-indigo-700 text-white p-3 rounded-xl transition-all duration-300 shadow-lg">
          <SearchIcon className="" />
        </Button>
      }
      labelPlacement="inside"
      placeholder="Search for city in Thailand"
      startContent={
        <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />
      }
      type="search"
    />
  );

  return (
    <div className="sticky">
      <div className="flex flex-col w-full">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-5">
            <p className="font-extrabold text-5xl text-white">Thailand Weather</p>
            {/* <p className="text-white font-bold">Thursday, October 30, 2025 • 06:42 AM</p> */}
            <p className="text-white font-bold">{formattedTime}</p>
          </div>
          {/* <Button color="primary" variant="flat" className="text-lg bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl backdrop-blur-md transition-all duration-300 font-semibold border border-white/20">
            °C
          </Button> */}
        </div>
        <div>
          <div className="hidden lg:flex">{searchInput}</div>
        </div>
      </div>
    </div>
  );
};
