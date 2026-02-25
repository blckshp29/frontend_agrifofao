import { useNavigate } from "react-router";
import { ArrowLeft, User, MapPin, Calendar, Settings, Bell, Shield, LogOut } from "lucide-react";

export function Profile() {
  const navigate = useNavigate();

  const menuOptions = [
    { icon: <User className="w-6 h-6" />, label: "Personal Info", action: () => {} },
    { icon: <Settings className="w-6 h-6" />, label: "Farm Settings", action: () => {} },
    { icon: <Shield className="w-6 h-6" />, label: "Financial Security", action: () => {} },
    { icon: <Bell className="w-6 h-6" />, label: "Notifications", action: () => navigate("/notifications") },
    { icon: <LogOut className="w-6 h-6" />, label: "Log Out", action: () => navigate("/login") },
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
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate("/")} className="p-2">
            <ArrowLeft className="w-8 h-8 text-white" />
          </button>
          <h1 className="text-[29px] font-extrabold text-white font-['Inter']">Profile & Settings</h1>
        </div>

        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-[30px] border-4 border-white/40 flex items-center justify-center shadow-xl">
            <User className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* User Name */}
        <h2 className="text-[24px] font-bold text-white text-center mb-6 font-['Inter']">Jan Dela Cruz</h2>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-4 border border-white/20 shadow-lg text-center">
            <MapPin className="w-6 h-6 text-white mx-auto mb-1" />
            <p className="text-[12px] text-white/80 font-['Inter']">Hectares</p>
            <p className="text-[18px] font-bold text-white font-['Inter']">5.2</p>
          </div>
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-4 border border-white/20 shadow-lg text-center">
            <MapPin className="w-6 h-6 text-white mx-auto mb-1" />
            <p className="text-[12px] text-white/80 font-['Inter']">Region</p>
            <p className="text-[18px] font-bold text-white font-['Inter']">IV-A</p>
          </div>
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-4 border border-white/20 shadow-lg text-center">
            <Calendar className="w-6 h-6 text-white mx-auto mb-1" />
            <p className="text-[12px] text-white/80 font-['Inter']">Member Since</p>
            <p className="text-[18px] font-bold text-white font-['Inter']">2024</p>
          </div>
        </div>

        {/* Menu Options */}
        <div className="space-y-3">
          {menuOptions.map((option, index) => (
            <button
              key={index}
              onClick={option.action}
              className="w-full backdrop-blur-[30px] bg-white/20 rounded-[24px] p-5 border border-white/20 shadow-lg flex items-center gap-4 hover:bg-white/30 transition-all"
            >
              <div className="text-white">{option.icon}</div>
              <span className="text-[16px] font-semibold text-white flex-1 text-left font-['Inter']">{option.label}</span>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
