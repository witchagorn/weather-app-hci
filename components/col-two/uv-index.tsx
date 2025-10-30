import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import React from "react";
import UvChartCanvas from "../graphs/chart/uv-line";

const weatherData = {
  current: { uvIndex: 8 }
};

const UvSunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-6.364-.386 1.591-1.591M3 12h2.25m.386-6.364 1.591 1.591" />
  </svg>
);

const WarningIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
  </svg>
);

const getUvText = (uvIndex) => {
  if (uvIndex >= 8) return "Very High";
  if (uvIndex >= 6) return "High";
  if (uvIndex >= 3) return "Moderate";
  return "Low";
};

export default function UvIndex() {
  const uvIndex = weatherData.current.uvIndex;
  const uvText = getUvText(uvIndex);

  return (
    <Card className="w-full border border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
      <CardHeader className="text-xl text-white font-bold">
        <div className="flex items-center gap-2">
          <UvSunIcon />
          <span>UV Index</span>
        </div>
      </CardHeader>
      
      <CardBody className="flex flex-col gap-4">
        
        <div className="flex items-baseline gap-2">
          <p className="text-white text-6xl font-bold">{uvIndex}</p>
          <p className="text-white text-2xl font-bold">{uvText}</p>
        </div>
        
        <Card className="bg-white/2 p-0 shadow-lg backdrop-blur-xl">
          <CardBody className="text-white">
            <div className="flex items-center gap-2 font-medium">
              <WarningIcon />
              <span>Extra protection needed</span>
            </div>
          </CardBody>
        </Card>
        
        <Card className="h-48 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
          <CardBody>
            <div className="w-full h-full">
              <UvChartCanvas />
            </div>
          </CardBody>
        </Card>
        
      </CardBody>
    </Card>
  );
}