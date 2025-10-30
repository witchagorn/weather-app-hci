'use client'
import { Button } from "@heroui/button";
import Location from "@/components/location";
import TempGraph from "@/components/graphs/temp-graph";
import PmGraph from "@/components/graphs/pm-graph";
import HourForecast from "@/components/hour-forecast";
import WeatherDetail from "@/components/col-two/weather-detail";
import UvIndex from "@/components/col-two/uv-index";
import AirQuality from "@/components/col-two/air-quality";

import { useState } from "react";
import SevenDays from "@/components/sevendays";

export default function Home() {
  const [activeTab, setActiveTab] = useState('today');
  return (
    <div className="grid grid-cols-12">
      {/* Column 1 */}
      <div className="col-span-8 flex flex-col gap-5 p-2">
        <Location />
        <div className="flex gap-3">
          <Button color="primary" variant="solid"
            onPress={() => setActiveTab('today')}
            className={`h-11 font-bold text-lg transition-all duration-300 ${activeTab === 'today'
              ? 'bg-white text-[#053B48] shadow-xl scale-105'
              : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'} `}>
            Today's Details
          </Button>
          <Button color="primary" variant="solid"
            onPress={() => setActiveTab('week')}
            className={`h-11 font-bold text-lg transition-all duration-300 ${activeTab === 'week'
              ? 'bg-white text-[#053B48] shadow-xl scale-105'
              : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'} `}>
            7-Days Forecast
          </Button>
        </div>
        {/* Graph */}
        {activeTab === "today" ?
          <>
            <div className="flex gap-7">
              <TempGraph />
              <PmGraph />
            </div>
            <div>
              <HourForecast />
            </div>
          </>
          :
          <>
            <div>
              <SevenDays />
            </div>
          </>
        }

      </div>
      {/* Column 2 */}
      <div className="col-span-4 flex flex-col gap-5 p-2">
        <WeatherDetail />
        <UvIndex />
        <AirQuality />
      </div>
    </div>
  );
}
