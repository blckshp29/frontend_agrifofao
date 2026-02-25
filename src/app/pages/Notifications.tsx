import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Cloud, DollarSign, Sprout } from "lucide-react";

export function Notifications() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("All");

  const notifications = [
    {
      id: 1,
      icon: <Cloud className="w-6 h-6 text-white" />,
      title: "Heavy Rain Alert",
      description: "Rain expected in 3 hours.\nConsider postponing fertilizer application.",
      time: "5 min ago",
      category: "Weather",
      unread: true,
    },
    {
      id: 2,
      icon: <DollarSign className="w-6 h-6 text-white" />,
      title: "Transaction Added",
      description: "₱1,800 expense recorded for seeds.\nCheck your financials page.",
      time: "2 hours ago",
      category: "Financials",
      unread: true,
    },
    {
      id: 3,
      icon: <Sprout className="w-6 h-6 text-white" />,
      title: "Farm Cycle Update",
      description: "Water Irrigation phase is due today.\nMaintain 5cm flood depth.",
      time: "1 day ago",
      category: "Farm Alerts",
      unread: false,
    },
    {
      id: 4,
      icon: <Cloud className="w-6 h-6 text-white" />,
      title: "Weather Improving",
      description: "Clear skies forecast for next 3 days.\nGood time for field activities.",
      time: "2 days ago",
      category: "Weather",
      unread: false,
    },
  ];

  const tabs = ["All", "Weather", "Farm Alerts"];

  const filteredNotifications = activeTab === "All" 
    ? notifications 
    : notifications.filter(n => {
        if (activeTab === "Weather") return n.category === "Weather";
        if (activeTab === "Farm Alerts") return n.category === "Farm Alerts" || n.category === "Financials";
        return true;
      });

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-auto">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-70 blur-[20px]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto">
        {/* Header */}
        <div className="backdrop-blur-[30px] bg-[#54811b]/80 px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate("/")} className="p-2">
              <ArrowLeft className="w-8 h-8 text-white" />
            </button>
            <h1 className="text-[24px] font-extrabold text-white font-['Inter']">Notifications</h1>
          </div>
          <button className="text-[14px] text-white/80 hover:text-white">
            Mark all as read
          </button>
        </div>

        {/* Tabs */}
        <div className="backdrop-blur-[30px] bg-white/10 px-6 py-3 flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-[16px] text-[14px] font-semibold font-['Inter'] transition-all ${
                activeTab === tab
                  ? "bg-white/30 text-white"
                  : "bg-transparent text-white/70 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="px-6 py-4 space-y-3">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-5 border border-white/20 shadow-lg relative"
            >
              {/* Unread Indicator */}
              {notification.unread && (
                <div className="absolute top-5 right-5 w-3 h-3 bg-[#53ff15] rounded-full shadow-lg" />
              )}

              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-full bg-[#54811b]/80 flex items-center justify-center flex-shrink-0">
                  {notification.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-[16px] font-bold text-white mb-1 font-['Inter']">
                    {notification.title}
                  </h3>
                  <p className="text-[14px] text-white/90 mb-2 whitespace-pre-line font-['Inter']">
                    {notification.description}
                  </p>
                  <p className="text-[12px] text-white/70 font-['Inter']">{notification.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
