import { useNavigate } from "react-router";
import { ArrowLeft, Check, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

export function Insights() {
  const navigate = useNavigate();

  const comparisonData = [
    { name: "Total Expense", lastSeason: 800, current: 600 },
    { name: "Chemical Cost", lastSeason: 200, current: 150 },
    { name: "Net Profit", lastSeason: 1250, current: 1450 },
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
          <h1 className="text-[32px] font-extrabold text-white font-['Inter']">Insights</h1>
        </div>

        {/* Section: Cycle Efficiency */}
        <div className="mb-6">
          <h2 className="text-[20px] font-extrabold text-white mb-4 font-['Inter']">Cycle Efficiency</h2>
          
          {/* Expenses Card */}
          <div className="backdrop-blur-[30px] bg-[#1729a3]/70 rounded-[26px] p-6 mb-4 border border-white/20 shadow-xl">
            <p className="text-[16px] font-light text-white mb-2 font-['Inter']">Total Expenses Since Land Prep</p>
            <p className="text-[48px] font-bold text-white mb-3 font-['Segoe_UI']">₱0.00</p>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-[#53ff15]" />
              <p className="text-[16px] font-light text-[#53ff15] font-['Inter']">5% Lower than last season average</p>
            </div>
          </div>
        </div>

        {/* Section: Last Harvest vs Current */}
        <div className="mb-6">
          <h2 className="text-[20px] font-extrabold text-white mb-4 font-['Inter']">Last Harvest vs Current</h2>
          
          {/* Comparison Card */}
          <div className="backdrop-blur-[30px] bg-[#f6f8ff]/70 rounded-[26px] p-6 mb-4 border border-white/20 shadow-xl">
            <h3 className="text-[15px] font-bold text-[#123605] mb-4 font-['Inter']">Net Profit Comparison</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="text-center">
                <p className="text-[16px] font-bold text-[#fdefef]/80 mb-2 font-['Inter']">Last Season</p>
                <p className="text-[16px] font-bold text-[#f5fdf3]/80 font-['Inter']">₱1,250</p>
              </div>
              <div className="text-center">
                <p className="text-[16px] font-bold text-[#fdefef]/80 mb-2 font-['Inter']">Current (Proj.)</p>
                <div className="flex items-center justify-center gap-2">
                  <p className="text-[16px] font-bold text-[#3daf13]/80 font-['Inter']">₱1,450</p>
                  <div className="bg-[#f3f3f3] rounded-[10px] px-2 py-0.5">
                    <p className="text-[10px] font-bold text-[#4cfd0c]/80 font-['Inter']">+16%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="lastSeason" fill="#14b8a6" name="Last Harvest" />
                  <Bar dataKey="current" fill="#065f46" name="Current Season" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="backdrop-blur-[30px] bg-[#d9d9d9] rounded-[20px] p-5 border border-white/20 shadow-xl">
          <div className="flex items-start gap-2">
            <div className="flex-shrink-0">
              <span className="text-[20px]">💡</span>
            </div>
            <div>
              <p className="text-[16px] font-semibold text-black mb-1 font-['Inter']">
                AI Insight:
                <span className="font-light"> You are spending less on pesticides compared to the previous harvest. This suggests your pest management timing is improving!</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
