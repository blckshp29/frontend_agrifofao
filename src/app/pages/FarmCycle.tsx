import { useNavigate } from "react-router";
import { ArrowLeft, Check } from "lucide-react";

export function FarmCycle() {
  const navigate = useNavigate();

  const phases = [
    {
      title: "Land Preparation",
      date: "NOV 01 - COMPLETED",
      description: "Plowing and Harrowing finished.\nSoil condition: Ready.",
      status: "completed",
      icon: "🚜",
    },
    {
      title: "Transplanting",
      date: "NOV 10 - COMPLETED",
      description: "Seedlings planted.\nDensity: Standard.",
      status: "completed",
      icon: "🌱",
    },
    {
      title: "1st Fertilizer",
      date: "NOV 24 - COMPLETED",
      description: "Basal Application (Urea).",
      status: "completed",
      icon: "💼",
    },
    {
      title: "Water Irrigation",
      date: "TODAY • NOV 28",
      description: "Maintain 5cm flood depth for\nnutrient absorption.",
      status: "today",
      icon: "💧",
    },
    {
      title: "2nd Fertilizer",
      date: "DEC 10 (EST)",
      description: "Top Dressing stage. Pending\nweather check.",
      status: "upcoming",
      icon: "💼",
    },
    {
      title: "Harvesting",
      date: "FEB 15 (EST)",
      description: "Expected yield: 100 sacks.",
      status: "upcoming",
      icon: "🌾",
    },
  ];

  return (
    <div className="min-h-screen bg-[#54811b] relative overflow-auto">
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
      <div className="relative z-10 max-w-md mx-auto">
        {/* Header */}
        <div className="bg-[#54811b] px-6 py-6">
          <div className="flex items-center gap-4 mb-2">
            <button onClick={() => navigate("/")} className="p-2">
              <ArrowLeft className="w-8 h-8 text-white" />
            </button>
            <div>
              <h1 className="text-[24px] font-bold text-white font-['Times_New_Roman']">Farm Cycle Tracker</h1>
              <p className="text-[16px] font-bold text-white/80 font-['Times_New_Roman']">Rice Field Sector A • Wet Season</p>
            </div>
          </div>
        </div>

        {/* Progress Card */}
        <div className="bg-[#d9d9d9] mx-6 p-6 mb-6">
          <p className="text-[16px] font-bold text-black text-center mb-2 font-['Times_New_Roman']">SEASON PROGRESS</p>
          <p className="text-[45px] font-['ADLaM_Display'] text-[#54811b] text-center mb-2">0%</p>
          <p className="text-[16px] font-bold text-[#706868] text-center font-['Times_New_Roman']">
            Current Phase: <span className="text-black">Water Management</span>
          </p>
        </div>

        {/* Timeline */}
        <div className="px-6 pb-24">
          {phases.map((phase, index) => (
            <div key={index} className="relative mb-6">
              {/* Connecting Line */}
              {index < phases.length - 1 && (
                <div className="absolute left-[35px] top-[70px] w-[2px] h-[80px] bg-[#54811b]/30" />
              )}

              <div className="flex gap-4">
                {/* Icon Circle */}
                <div className={`w-[70px] h-[70px] rounded-full flex items-center justify-center flex-shrink-0 ${
                  phase.status === "upcoming" ? "bg-[#54811b]/50" : "bg-[#54811b]"
                }`}>
                  <span className="text-3xl">{phase.icon}</span>
                </div>

                {/* Content Card */}
                <div className={`flex-1 backdrop-blur-[30px] rounded-[15px] p-4 border ${
                  phase.status === "today"
                    ? "bg-[#249f0b] border-[#249f0b]"
                    : "bg-[#d9d9d9] border-[#d9d9d9]"
                } ${phase.status === "upcoming" ? "opacity-60" : ""}`}>
                  <p className={`text-[13px] mb-1 font-['Times_New_Roman'] ${
                    phase.status === "today" ? "text-[#d3ba2b] font-bold" : "text-black"
                  }`}>
                    {phase.date}
                  </p>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-[20px] font-bold text-black mb-1 font-['Times_New_Roman']">{phase.title}</h3>
                      <p className="text-[14px] text-black whitespace-pre-line font-['Times_New_Roman']">{phase.description}</p>
                    </div>
                    {phase.status === "completed" && (
                      <div className="ml-4">
                        <div className="bg-[#31b417] rounded-[8px] px-4 py-1 border border-[#2c2c2c]">
                          <p className="text-[16px] text-white font-['Inter']">Done</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Final Goal */}
          <div className="mt-8 bg-[#cdc8c8] rounded-[10px] p-4 text-center">
            <p className="text-[20px] font-bold text-[#54811b] font-['Inter']">🏁 Final Goal</p>
          </div>
        </div>
      </div>
    </div>
  );
}
