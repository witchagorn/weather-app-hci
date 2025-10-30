import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import React from "react";

const weatherData = {
  current: {
    pm25: 45,
    aqi: 85
  },
};

const LeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 8.618a4.5 4.5 0 0 0-6.364 0a4.5 4.5 0 0 0 0 6.364l6.364-6.364Zm-8.486 8.486a4.5 4.5 0 0 0 6.364 0a4.5 4.5 0 0 0 0-6.364l-6.364 6.364Z" />
  </svg>
);

const WarningIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
  </svg>
);

const getAqiInfo = (aqi) => {
  if (aqi <= 50) {
    return { text: "Good", color: "bg-green-500" };
  }
  if (aqi <= 100) {
    return { text: "Moderate", color: "bg-yellow-500" };
  }
  if (aqi <= 150) {
    return { text: "Unhealthy for Sensitive", color: "bg-orange-500" };
  }
  if (aqi <= 200) {
    return { text: "Unhealthy", color: "bg-red-500" };
  }
  if (aqi <= 300) {
    return { text: "Very Unhealthy", color: "bg-purple-500" };
  }
  return { text: "Hazardous", color: "bg-red-800" };
};


export default function AirQuality() {
    const { pm25, aqi } = weatherData.current;
    const { text: aqiText, color: aqiColor } = getAqiInfo(aqi);
    const barWidth = `${Math.min((aqi / 200) * 100, 100)}%`; // Max bar at 200 AQI

    return (
        <Card className="w-full border border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
            <CardHeader className="text-xl text-white font-bold">
                <div className="flex items-center gap-2">
                    <LeafIcon />
                    <span>Air Quality</span>
                </div>
            </CardHeader>
            <CardBody className="flex flex-col gap-3">
                <div className="flex items-end gap-3">
                    <h1 className="text-5xl text-white font-extrabold">
                        {pm25}
                    </h1>
                    <p className="text-xl text-[#ffffffa6] font-light">
                        μg/m³
                    </p>
                </div>
                <h1 className="text-xl text-white font-semibold">PM2.5 - Unhealthy for Sensitive</h1>
                <div className="flex flex-col gap-3">
                    <Card className="bg-white/2 p-0 shadow-lg backdrop-blur-xl">
                        <CardBody className="text-white">
                            <div className="flex items-center gap-2 font-medium">
                                <WarningIcon />
                                <span>Sensitive groups should limit outdoor activity</span>
                            </div>
                        </CardBody>
                    </Card>
                    <Card className="bg-white/2 p-0 shadow-lg backdrop-blur-xl">
                        <CardBody className="px-6">
                            <div className="flex justify-between text-white">
                                <h1 className="text-[#ffffffc9] font-semibold text-lg">Air Quality Index</h1>
                                <h1 className="text-2xl font-bold">{aqi}</h1>
                            </div>
                            
                            <div className="w-full bg-white/20 rounded-full h-2 my-2">
                                <div 
                                    className={`${aqiColor} h-2 rounded-full`}
                                    style={{ width: barWidth }}
                                ></div>
                            </div>
                            <p className="text-white/80 text-sm font-medium">{aqiText}</p>
                            
                        </CardBody>
                    </Card>
                </div>

            </CardBody>

        </Card>
    );
}