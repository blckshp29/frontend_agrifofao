import { useNavigate } from "react-router";
import { ArrowLeft, Wind, Droplets, CloudRain, CloudDrizzle, CloudSun, Sun, Cloud } from "lucide-react";

export function Weather() {
  const navigate = useNavigate();

  const hourlyData = [
    { time: "Now", icon: <CloudRain className="w-8 h-8 text-blue-400" />, temp: "22°" },
    { time: "10 AM", icon: <CloudDrizzle className="w-8 h-8 text-blue-300" />, temp: "23°" },
    { time: "11 AM", icon: <CloudDrizzle className="w-8 h-8 text-blue-300" />, temp: "24°" },
    { time: "12 PM", icon: <Cloud className="w-8 h-8 text-gray-300" />, temp: "26°" },
    { time: "1 PM", icon: <CloudSun className="w-8 h-8 text-yellow-300" />, temp: "28°" },
  ];

  const weeklyData = [
    { day: "Today", icon: <CloudRain className="w-6 h-6 text-blue-400" />, condition: "Rainy", high: "22°", low: "19°" },
    { day: "Wed", icon: <CloudDrizzle className="w-6 h-6 text-blue-300" />, condition: "Showers", high: "24°", low: "20°" },
    { day: "Thu", icon: <CloudSun className="w-6 h-6 text-yellow-300" />, condition: "Cloudy", high: "27°", low: "22°" },
    { day: "Fri", icon: <Sun className="w-6 h-6 text-yellow-400" />, condition: "Sunny", high: "29°", low: "23°" },
    { day: "Sat", icon: <Sun className="w-6 h-6 text-yellow-400" />, condition: "Sunny", high: "30°", low: "24°" },
  ];

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-auto">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <div className="relative z-10 px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate("/")} className="p-2">
            <ArrowLeft className="w-8 h-8 text-white" />
          </button>
          <h1 className="text-[29px] font-extrabold text-white font-['Inter']">Weather Forecast</h1>
        </div>

        {/* Current Weather Card */}
        <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-6 mb-6 border border-white/20 shadow-xl">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-3 h-3" viewBox="0 0 10.5 14" fill="none">
              <path d="M5.25 0C2.625 0 0.5 2.125 0.5 4.75C0.5 8.125 5.25 14 5.25 14C5.25 14 10 8.125 10 4.75C10 2.125 7.875 0 5.25 0ZM5.25 6.5C4.25 6.5 3.5 5.75 3.5 4.75C3.5 3.75 4.25 3 5.25 3C6.25 3 7 3.75 7 4.75C7 5.75 6.25 6.5 5.25 6.5Z" fill="#F3F4F6"/>
            </svg>
            <p className="text-[14px] text-[#f3f4f6] font-['Inter']">San Francisco Farm</p>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-[30px] font-bold text-white mb-1 font-['Inter']">Heavy Rain</h2>
              <p className="text-[14px] text-[#e5e7eb] font-['Inter']">Feels like 24°C</p>
            </div>
            <p className="text-[60px] font-bold text-white leading-none tracking-[-3px] font-['Inter']">22°</p>
          </div>

          <div className="border-t border-white/10 pt-4 grid grid-cols-3 gap-4 text-white">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Wind className="w-4 h-4 text-white/70" />
                <p className="text-[12px] text-white/70">Wind</p>
              </div>
              <p className="text-[18px] font-semibold">12 km/h</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Droplets className="w-4 h-4 text-white/70" />
                <p className="text-[12px] text-white/70">Humidity</p>
              </div>
              <p className="text-[18px] font-semibold">87 %</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <CloudRain className="w-4 h-4 text-white/70" />
                <p className="text-[12px] text-white/70">Precip</p>
              </div>
              <p className="text-[18px] font-semibold">8.2 mm</p>
            </div>
          </div>
        </div>

        {/* Farming Advisory */}
        <div className="backdrop-blur-[30px] bg-[#14b8a6]/80 rounded-[24px] p-5 mb-6 border border-white/20 shadow-xl">
          <div className="flex items-start gap-3">
            <div className="bg-white/20 rounded-full p-2">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-white mb-1 font-['Inter']">Farming Advisory</h3>
              <p className="text-[14px] text-white/90 font-['Inter']">
                Heavy rainfall expected. Pause fertilizer application on Rice Field A to prevent runoff.
              </p>
            </div>
          </div>
        </div>

        {/* Hourly Forecast */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[20px] font-extrabold text-white font-['Inter']">Hourly</h3>
            <button className="text-[14px] text-white/80">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {hourlyData.map((hour, index) => (
              <div
                key={index}
                className="backdrop-blur-[30px] bg-white/20 rounded-[16px] p-4 min-w-[80px] flex flex-col items-center border border-white/20"
              >
                <p className="text-[12px] text-white/80 mb-2 font-['Inter']">{hour.time}</p>
                {hour.icon}
                <p className="text-[16px] font-bold text-white mt-2 font-['Inter']">{hour.temp}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Next 7 Days */}
        <div>
          <h3 className="text-[20px] font-extrabold text-white mb-3 font-['Inter']">Next 7 Days</h3>
          <div className="backdrop-blur-[30px] bg-white/90 rounded-[24px] p-4 border border-white/20 shadow-xl">
            {weeklyData.map((day, index) => (
              <div key={index}>
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3 flex-1">
                    <p className="text-[14px] font-semibold text-black/80 w-12 font-['Inter']">{day.day}</p>
                    {day.icon}
                    <p className="text-[14px] text-black/70 font-['Inter']">{day.condition}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-[16px] font-bold text-black/90 font-['Inter']">{day.high}</p>
                    <p className="text-[14px] text-black/50 font-['Inter']">{day.low}</p>
                  </div>
                </div>
                {index < weeklyData.length - 1 && <div className="h-px bg-black/10" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
