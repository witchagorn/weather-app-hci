import React from 'react';
import {Card, CardHeader, CardBody, CardFooter} from "@heroui/card";

// -----------------------------------------------------------------
// 1. Mock Data (จากที่คุณเคยให้มา)
// -----------------------------------------------------------------
const hourlyData = [
  { time: '9 AM', temp: 28, icon: 'sun', uv: 4, pm25: 38 },
  { time: '12 PM', temp: 32, icon: 'cloud', uv: 8, pm25: 45 },
  { time: '3 PM', temp: 33, icon: 'cloud', uv: 7, pm25: 52 },
  { time: '6 PM', temp: 30, icon: 'cloud', uv: 3, pm25: 48 },
  { time: '9 PM', temp: 27, icon: 'cloud', uv: 0, pm25: 42 }
];

// -----------------------------------------------------------------
// 2. Helper Components (สำหรับไอคอน)
// -----------------------------------------------------------------

// ไอคอนหลัก (แดด, เมฆ)
const WeatherIcon = ({ iconName, className = "w-12 h-12" }) => {
  if (iconName === 'sun') {
    // Sun Icon
    return (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth={1.5} 
        stroke="currentColor" 
        className={className}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-6.364-.386 1.591-1.591M3 12h2.25m.386-6.364 1.591 1.591M12 12a2.25 2.25 0 0 0-2.25 2.25c0 1.35.51 2.57 1.36 3.497.85.927 2.073 1.503 3.39 1.503s2.54-.576 3.39-1.503c.85-.927 1.36-2.147 1.36-3.497a2.25 2.25 0 0 0-2.25-2.25h-4.5Z" />
      </svg>
    );
  }
  if (iconName === 'cloud') {
    // Cloud Icon
    return (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth={1.5} 
        stroke="currentColor" 
        className={className}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.758 5.25 5.25 0 0 0-9.75 1.141 4.5 4.5 0 0 0-1.332 7.257Z" />
      </svg>
    );
  }
  return null;
};

// ไอคอนเล็ก (UV)
const MiniSunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-yellow-300">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-6.364-.386 1.591-1.591M3 12h2.25m.386-6.364 1.591 1.591" />
  </svg>
);

// ไอคอนเล็ก (PM2.5)
const MiniLeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-green-300">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 8.618a4.5 4.5 0 0 0-6.364 0a4.5 4.5 0 0 0 0 6.364l6.364-6.364Zm-8.486 8.486a4.5 4.5 0 0 0 6.364 0a4.5 4.5 0 0 0 0-6.364l-6.364 6.364Z" />
  </svg>
);


// -----------------------------------------------------------------
// 3. Component หลัก
// -----------------------------------------------------------------
export default function HourForecast() {
  return (
    <Card className="w-full border border-white/30 bg-white/2 p-0 shadow-lg backdrop-blur-xl">
      <CardHeader>
        <h1 className="text-xl text-white font-bold">Hourly Forecast</h1>
      </CardHeader>
      <CardBody>
        {/* ใช้ Grid 5-columns และให้มีช่องว่าง (gap) */}
        <div className="grid grid-cols-5 gap-3 md:gap-4">
          
          {hourlyData.map((hour, index) => (
            
            // นี่คือ Card ย่อยแต่ละอัน
            <div 
              key={index} 
              // สไตล์ Card ย่อยให้เหมือนในรูป (สีม่วงโปร่งแสง, ขอบมน)
              className="flex flex-col items-center p-3 md:p-4 bg-[#6B4E6A]/20 border border-white/20 rounded-2xl text-white text-center"
            >
              {/* 1. เวลา */}
              <span className="text-sm font-medium text-white/90 mb-2">{hour.time}</span>
              
              {/* 2. ไอคอนหลัก */}
              <div className="my-2">
                <WeatherIcon iconName={hour.icon} className="w-10 h-10 md:w-12 md:h-12" />
              </div>
              
              {/* 3. อุณหภูมิ */}
              <span className="text-2xl md:text-3xl font-bold mt-1 mb-2">{hour.temp}°</span>
              
              {/* 4. UV */}
              <div className="flex items-center justify-center gap-1.5 text-sm text-white/90">
                <MiniSunIcon />
                <span>{hour.uv}</span>
              </div>
              
              {/* 5. PM2.5 */}
              <div className="flex items-center justify-center gap-1.5 text-sm text-white/90 mt-1">
                <MiniLeafIcon />
                <span>{hour.pm25}</span>
              </div>
            </div>
            
          ))}
          
        </div>
      </CardBody>
    </Card>
  );
}