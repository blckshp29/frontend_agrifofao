import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Cloud, CloudRain, Plus, User, Bell, Settings, Info, LogOut, Menu, X } from "lucide-react";
import { useApp } from "../context/AppContext";

export function Home() {
  const navigate = useNavigate();
  const { user, crops, addCrop, weatherData, setWeatherData } = useApp();
  const [showAddCropModal, setShowAddCropModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [cropForm, setCropForm] = useState({
    cropType: "RICE" as "RICE" | "COCONUT" | "CORN" | "VEGETABLES",
    fieldName: "",
    budget: "",
    size: "",
  });

  // Fetch weather data from Open-Meteo API
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Default to Manila coordinates if user location not available
        const latitude = 14.5995;
        const longitude = 120.9842;
        
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=Asia/Manila`
        );
        
        if (response.ok) {
          const data = await response.json();
          
          // Map weather codes to conditions
          const getWeatherCondition = (code: number) => {
            if (code === 0) return "Clear";
            if (code <= 3) return "Partly Cloudy";
            if (code <= 48) return "Foggy";
            if (code <= 67) return "Rainy";
            if (code <= 77) return "Snowy";
            if (code <= 82) return "Heavy Rain";
            return "Stormy";
          };

          setWeatherData({
            temperature: Math.round(data.current.temperature_2m),
            condition: getWeatherCondition(data.current.weather_code),
            feelsLike: Math.round(data.current.temperature_2m),
            wind: Math.round(data.current.wind_speed_10m),
            humidity: data.current.relative_humidity_2m,
            precipitation: data.current.precipitation,
            hourly: data.hourly,
            daily: data.daily,
          });
        }
      } catch (error) {
        console.error("Failed to fetch weather:", error);
        setWeatherData({
          temperature: 0,
          condition: "Unavailable",
          feelsLike: 0,
          wind: 0,
          humidity: 0,
          precipitation: 0,
          hourly: [],
          daily: [],
        });
      }
    };

    fetchWeather();
    // Refresh weather every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [setWeatherData]);

  const handleAddCrop = async () => {
    if (cropForm.fieldName && cropForm.budget && cropForm.size) {
      try {
        await addCrop({
          cropType: cropForm.cropType,
          fieldName: cropForm.fieldName,
          budget: parseFloat(cropForm.budget),
          size: parseFloat(cropForm.size),
        });
        setCropForm({
          cropType: "RICE",
          fieldName: "",
          budget: "",
          size: "",
        });
        setShowAddCropModal(false);
      } catch (error: any) {
        alert(error?.message || "Failed to add crop");
      }
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-hidden">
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
      <div className="relative z-10 px-6 py-8 max-w-md mx-auto pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[32px] font-extrabold text-white font-['Inter']">
              Hi {user?.username || "Farmer"}!
            </h1>
          </div>
          <div className="flex gap-4 items-center">
            <button onClick={() => navigate("/notifications")} className="p-2">
              <Bell className="w-6 h-6 text-white" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-[60px] h-[60px] rounded-full bg-white/20 backdrop-blur-[30px] border-2 border-white/40 overflow-hidden flex items-center justify-center"
              >
                <User className="w-8 h-8 text-white" />
              </button>

              {/* User Menu Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 backdrop-blur-[30px] bg-white/90 rounded-[16px] shadow-xl border border-white/20 overflow-hidden z-50">
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-white/50 flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    <span className="text-[14px] font-medium">Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-white/50 flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    <span className="text-[14px] font-medium">Settings</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-white/50 flex items-center gap-2"
                  >
                    <Info className="w-4 h-4" />
                    <span className="text-[14px] font-medium">About</span>
                  </button>
                  <div className="h-px bg-black/10" />
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left hover:bg-white/50 flex items-center gap-2 text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-[14px] font-medium">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Weather Widget */}
        <div
          className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-6 mb-6 border border-white/20 shadow-xl cursor-pointer"
          onClick={() => navigate("/weather")}
        >
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-3 h-3" viewBox="0 0 10.5 14" fill="none">
              <path d="M5.25 0C2.625 0 0.5 2.125 0.5 4.75C0.5 8.125 5.25 14 5.25 14C5.25 14 10 8.125 10 4.75C10 2.125 7.875 0 5.25 0ZM5.25 6.5C4.25 6.5 3.5 5.75 3.5 4.75C3.5 3.75 4.25 3 5.25 3C6.25 3 7 3.75 7 4.75C7 5.75 6.25 6.5 5.25 6.5Z" fill="#F3F4F6"/>
            </svg>
            <p className="text-[14px] text-[#f3f4f6] font-['Inter']">
              {user?.city || "Your Location"}
            </p>
          </div>

          <h2 className="text-[30px] font-bold text-white mb-1 font-['Inter']">
            {weatherData?.condition || "Loading..."}
          </h2>
          <p className="text-[14px] text-[#e5e7eb] mb-6 font-['Inter']">
            Feels like {weatherData?.feelsLike || "--"}°C
          </p>

          <div className="flex items-center justify-between mb-6">
            <div className="relative w-24 h-24">
              {weatherData?.condition.includes("Rain") ? (
                <>
                  <div className="absolute left-0 top-6">
                    <svg width="75" height="60" viewBox="0 0 75 60" fill="none">
                      <path d="M60 20C60 8.96 51.04 0 40 0C30.6 0 22.8 6.28 20.4 15C8.8 16 0 25.6 0 37.5C0 49.92 10.08 60 22.5 60H58.75C67.92 60 75.5 52.42 75.5 43.25C75.5 34.56 68.68 27.32 60 20Z" fill="#E5E7EB"/>
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-0">
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <path d="M8 10L10 18L8 26M18 6L20 18L18 30M28 10L30 18L28 26" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </>
              ) : (
                <div className="absolute left-0 top-0">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="12" fill="#FACC15"/>
                    <path d="M24 4V8M24 40V44M44 24H40M8 24H4M38.36 9.64L35.54 12.46M12.46 35.54L9.64 38.36M38.36 38.36L35.54 35.54M12.46 12.46L9.64 9.64" stroke="#FACC15" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              )}
            </div>
            <div className="text-right">
              <p className="text-[60px] font-bold text-white leading-none tracking-[-3px] font-['Inter']">
                {weatherData?.temperature || "--"}°
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex justify-around text-white">
            <div className="text-center">
              <p className="text-[12px] text-[#d1d5db] mb-1">Wind</p>
              <p className="text-[18px] font-semibold">{weatherData?.wind || "--"} <span className="text-[12px] font-normal">km/h</span></p>
            </div>
            <div className="text-center border-l border-r border-white/10 px-4">
              <p className="text-[12px] text-[#d1d5db] mb-1">Humidity</p>
              <p className="text-[18px] font-semibold">{weatherData?.humidity || "--"} <span className="text-[12px] font-normal">%</span></p>
            </div>
            <div className="text-center">
              <p className="text-[12px] text-[#d1d5db] mb-1">Precip</p>
              <p className="text-[18px] font-semibold">{weatherData?.precipitation || "0"} <span className="text-[12px] font-normal">mm</span></p>
            </div>
          </div>
        </div>

        {/* Add Crops Button */}
        <button
          onClick={() => setShowAddCropModal(true)}
          className="w-full bg-[#54811b] rounded-[20px] py-5 mb-6 flex items-center justify-center gap-3 shadow-xl"
        >
          <Plus className="w-8 h-8 text-white" />
          <span className="text-[20px] font-extrabold text-white font-['Inter']">ADD CROPS</span>
        </button>

        {/* My Crops */}
        {crops.length > 0 && (
          <div>
            <h3 className="text-[20px] font-extrabold text-white mb-4 font-['Inter']">MY CROPS</h3>
            <div className="space-y-3">
              {crops.map((crop) => (
                <div
                  key={crop.id}
                  className="backdrop-blur-[30px] bg-white/20 rounded-[20px] p-5 border border-white/20 shadow-lg cursor-pointer"
                  onClick={() => navigate(`/crop/${crop.id}`)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-[24px] font-extrabold text-white font-['Inter']">{crop.cropType}</h4>
                      <p className="text-[16px] text-white/90 font-['Inter']">{crop.fieldName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[14px] text-white/80 font-['Inter']">Budget</p>
                      <p className="text-[18px] font-bold text-white font-['Inter']">₱{crop.budget.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-white/80">
                    <p className="text-[14px] font-['Inter']">Size: {crop.size} hectares</p>
                    <p className="text-[14px] font-['Inter']">Tap to manage</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {crops.length === 0 && (
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[20px] p-8 border border-white/20 shadow-lg text-center">
            <p className="text-[16px] text-white font-['Inter']">No crops added yet. Click "ADD CROPS" to get started!</p>
          </div>
        )}
      </div>

      {/* Add Crop Modal */}
      {showAddCropModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] font-bold text-black font-['Inter']">Add New Crop</h2>
              <button onClick={() => setShowAddCropModal(false)}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Crop Type</label>
                <select
                  value={cropForm.cropType}
                  onChange={(e) => setCropForm({ ...cropForm, cropType: e.target.value as any })}
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                >
                  <option value="RICE">RICE</option>
                  <option value="COCONUT">COCONUT</option>
                  <option value="CORN">CORN</option>
                  <option value="VEGETABLES">VEGETABLES</option>
                </select>
              </div>

              <div>
                <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Field's Name</label>
                <input
                  type="text"
                  value={cropForm.fieldName}
                  onChange={(e) => setCropForm({ ...cropForm, fieldName: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  placeholder="e.g., Field A"
                />
              </div>

              <div>
                <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Budget (₱)</label>
                <input
                  type="number"
                  value={cropForm.budget}
                  onChange={(e) => setCropForm({ ...cropForm, budget: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Size (hectares)</label>
                <input
                  type="number"
                  step="0.01"
                  value={cropForm.size}
                  onChange={(e) => setCropForm({ ...cropForm, size: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddCropModal(false)}
                className="flex-1 py-3 bg-gray-300 rounded-[15px] text-black text-[16px] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCrop}
                className="flex-1 py-3 bg-[#238f0e] rounded-[15px] text-white text-[16px] font-bold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
