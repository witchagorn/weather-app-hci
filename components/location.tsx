"use client"
import { Card, CardBody } from "@heroui/react";
import { Image } from "@heroui/image";
import { fetchWeather } from "@/stores/weather-store";
import { useState, useEffect } from "react";
import { useStore } from "@nanostores/react";
import { weatherData, isLoading, error } from "@/stores/weather-store";
import { $provinceName } from "@/stores/search-province";
import { SearchProvince } from "@/stores/search-province";
import { Skeleton } from "@heroui/react";

export default function Location() {
  const data = useStore(weatherData);
  const loading = useStore(isLoading);
  const err = useStore(error);

  useEffect(() => {
    fetchWeather(317587);
    SearchProvince()
  }, [])

  const capitalizeFirst = (str: string) => {
    if (!str || typeof str !== 'string') {
      return str;
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <Card className="w-full border border-white/30 bg-white/2 p-6 shadow-lg backdrop-blur-xl">
      <CardBody className="grid grid-cols-2 p-0">
        <div className="flex flex-col col-span-1 text-white gap-3">
          {loading ?
            <div className="max-w-[300px] w-full flex items-center gap-3">
              <div className="w-full flex flex-col gap-2">
                <Skeleton className="h-3 w-3/5 rounded-lg" />
                <Skeleton className="h-3 w-4/5 rounded-lg" />
              </div>
            </div> :
            <p className="font-bold text-2xl">
              {capitalizeFirst($provinceName.get())}
            </p>
          }

          <div className="font-extrabold text-5xl flex items-baseline">
            {loading ?
              <div className="max-w-[300px] w-full flex items-center gap-3">
                <div className="w-full flex flex-col gap-2">
                  <Skeleton className="h-3 w-3/5 rounded-lg" />
                  <Skeleton className="h-3 w-4/5 rounded-lg" />
                </div>
              </div> :
              <>
                {data?.map((item, i) => {
                  const celsius = (item?.Temperature.Metric.Value);
                  return (
                    <div key={i}>
                      {celsius.toFixed(1)}
                    </div>
                  );
                })}
                <p className="text-3xl font-light text-[#cdddff]">°C</p>
              </>
            }
          </div>
          <div className="flex flex-col gap-1">
            {loading ?
              <div className="max-w-[300px] w-full flex items-center gap-3">
                <div className="w-full flex flex-col gap-2">
                  <Skeleton className="h-3 w-3/5 rounded-lg" />
                  <Skeleton className="h-3 w-4/5 rounded-lg" />
                </div>
              </div> :
              <>
                <p className="font-medium text-2xl">{data?.map(item => item.WeatherText)}</p>
                <div className="font-medium text-xl text-[#cdddff] flex gap-2">Feels like
                  {data?.map((item, i) => {
                    const celsius = (item?.Temperature.Metric.Value + 1.5);
                    return (
                      <div key={i}>
                        {celsius.toFixed(1)}°C
                      </div>
                    );
                  })}
                </div>
              </>}
          </div>
        </div>
        <div className="col-span-1 flex justify-end items-baseline">
          {
            loading ?
              <div className="w-32 h-32">
                <Skeleton className="w-full h-full rounded-lg" />
              </div>
              :
              <Image
                alt="HeroUI hero Image"
                src={`/${data?.map(item => item.WeatherIcon)[0]}.svg`}
                width={200}
              />
          }

        </div>
      </CardBody>
    </Card>
  );
}
