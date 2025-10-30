import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import React from "react";

const weatherData = {
  current: {
    humidity: 65,
    windSpeed: 12,
    visibility: 10,
    pressure: 1012,
  },
};

const WindIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    className="w-5 h-5 text-blue-300"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m0 0l-3.75-3.75M12 19.5l3.75-3.75M4.5 12h15m-15 0l3.75 3.75M4.5 12l3.75-3.75" />
  </svg>
);


export default function WeatherDetail() {
    const { humidity, windSpeed, visibility, pressure } = weatherData.current;

    return (
        <Card className="w-full h-96 border border-white/30 bg-white/2 p-3 shadow-lg backdrop-blur-xl">
            <CardHeader>
                <h1 className="text-xl text-white font-bold">Weather Detail</h1>
            </CardHeader>
            <CardBody className="grid grid-flow-row grid-cols-2 gap-5">
                
                <Card className="border-white/30 bg-white/2 shadow-lg backdrop-blur-xl">
                    <CardHeader className="text-lg text-[#ffffffe0] font-semibold">
                        Humidity
                    </CardHeader>
                    <CardBody>
                        <span className="text-4xl text-white font-bold">{humidity}%</span>
                    </CardBody>
                </Card>
                
                <Card className="border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
                    <CardHeader className="text-lg text-[#ffffffe0] font-semibold">
                        <div className="flex items-center gap-2">
                            <WindIcon />
                            <span>Wind</span>
                        </div>
                    </CardHeader>
                    <CardBody>
                         <div className="flex items-baseline gap-1">
                            <span className="text-4xl text-white font-bold">{windSpeed}</span>
                            <span className="text-base text-white/90 font-medium">km/h</span>
                        </div>
                    </CardBody>
                </Card>
                
                <Card className="border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
                    <CardHeader className="text-lg text-[#ffffffe0] font-semibold">
                        <div className="flex items-center gap-2">
                            <span className="text-blue-300">•</span>
                            <span>Visibility</span>
                        </div>
                    </CardHeader>
                    <CardBody>
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl text-white font-bold">{visibility}</span>
                            <span className="text-base text-white/90 font-medium">km</span>
                        </div>
                    </CardBody>
                </Card>
                
                <Card className="border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
                    <CardHeader className="text-lg text-[#ffffffe0] font-semibold">
                         <div className="flex items-center gap-2">
                            <span className="text-blue-300">•</span>
                            <span>Pressure</span>
                        </div>
                    </CardHeader>
                    <CardBody>
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl text-white font-bold">{pressure}</span>
                            <span className="text-base text-white/90 font-medium">mb</span>
                        </div>
                    </CardBody>
                </Card>
                
            </CardBody>
        </Card>
    );
}