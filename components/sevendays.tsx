import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import React from "react";

// -----------------------------------------------------------------
// 1. Mock Data (from previous context)
// -----------------------------------------------------------------
const weatherData = {
  weekly: [
    { day: 'Mon', high: 33, low: 26, condition: 'Sunny', icon: 'sun', pm25: 42 },
    { day: 'Tue', high: 32, low: 25, condition: 'Cloudy', icon: 'cloud', pm25: 38 },
    { day: 'Wed', high: 30, low: 24, condition: 'Rainy', icon: 'rain', pm25: 28 },
    { day: 'Thu', high: 31, low: 25, condition: 'Cloudy', icon: 'cloud', pm25: 35 },
    { day: 'Fri', high: 33, low: 26, condition: 'Sunny', icon: 'sun', pm25: 45 },
    { day: 'Sat', high: 32, low: 25, condition: 'Partly Cloudy', icon: 'cloud', pm25: 40 },
    { day: 'Sun', high: 31, low: 24, condition: 'Cloudy', icon: 'cloud', pm25: 36 }
  ]
};

// -----------------------------------------------------------------
// 2. Icon Components
// -----------------------------------------------------------------

const LeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-green-300">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 8.618a4.5 4.5 0 0 0-6.364 0a4.5 4.5 0 0 0 0 6.364l6.364-6.364Zm-8.486 8.486a4.5 4.5 0 0 0 6.364 0a4.5 4.5 0 0 0 0-6.364l-6.364 6.364Z" />
  </svg>
);

const TempHighIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5 text-red-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
  </svg>
);

const TempLowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5 text-blue-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
  </svg>
);

const DailyWeatherIcon = ({ iconName, className = "w-8 h-8" }) => {
  switch (iconName) {
    case 'sun':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-6.364-.386 1.591-1.591M3 12h2.25m.386-6.364 1.591 1.591M12 12a2.25 2.25 0 0 0-2.25 2.25c0 1.35.51 2.57 1.36 3.497.85.927 2.073 1.503 3.39 1.503s2.54-.576 3.39-1.503c.85-.927 1.36-2.147 1.36-3.497a2.25 2.25 0 0 0-2.25-2.25h-4.5Z" />
        </svg>
      );
    case 'rain':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 18.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm3 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm3 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
        </svg>
      );
    case 'cloud':
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.758 5.25 5.25 0 0 0-9.75 1.141 4.5 4.5 0 0 0-1.332 7.257Z" />
        </svg>
      );
  }
};


// -----------------------------------------------------------------
// 3. Main Component
// -----------------------------------------------------------------
export default function SevenDays() {
  return (
    <Card className="w-full border border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
      <CardHeader className="text-xl text-white font-bold">
        7-Day Forecast
      </CardHeader>
      <CardBody className="flex flex-col gap-2">
        {weatherData.weekly.map((day) => (
          <div 
            key={day.day}
            className="flex items-center gap-4 p-3 bg-white/10 rounded-lg text-white"
          >
            {/* Day */}
            <span className="w-10 font-bold text-lg">{day.day}</span>
            
            {/* Icon & Condition */}
            <div className="flex-1 flex items-center gap-3">
              <DailyWeatherIcon iconName={day.icon} />
              <span className="font-semibold text-lg">{day.condition}</span>
            </div>
            
            {/* PM2.5 */}
            <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2 py-1">
              <LeafIcon />
              <span className="text-xs font-medium">{day.pm25} μg/m³</span>
            </div>
            
            {/* Temps */}
            <div className="flex items-center gap-2 text-lg font-bold">
              <div className="flex items-center">
                <TempHighIcon />
                <span>{day.high}°</span>
              </div>
              <div className="flex items-center text-white/70">
                <TempLowIcon />
                <span>{day.low}°</span>
              </div>
            </div>
          </div>
        ))}
      </CardBody>
    </Card>
  );
}