import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";
import { useApp } from "../context/AppContext";

export function CropInsight() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { crops, transactions } = useApp();

  const crop = crops.find((c) => c.id === id);
  const cropTransactions = transactions.filter((t) => t.cropId === id);

  if (!crop) {
    return (
      <div className="min-h-screen bg-[#7ad05a] flex items-center justify-center">
        <p className="text-white text-xl">Crop not found</p>
      </div>
    );
  }

  const budgetTotal = cropTransactions
    .filter((t) => t.type === "budget")
    .reduce((sum, t) => sum + t.amount, 0) + crop.budget;
  const income = cropTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = cropTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const netProfit = income - expense;

  // Comparison data (in a real app, this would come from historical data)
  const comparisonData = [
    { name: "Total Expense", lastHarvest: 0, current: expense / 1000 },
    { name: "Net Profit", lastHarvest: 0, current: netProfit / 1000 },
  ];

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-auto">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 px-6 py-8 max-w-md mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate(`/crop/${id}`)} className="p-2">
            <ArrowLeft className="w-8 h-8 text-white" />
          </button>
          <h1 className="text-[32px] font-extrabold text-white font-['Inter']">Insights</h1>
        </div>

        {/* Financial Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[20px] p-4 border border-white/20 shadow-lg text-center">
            <p className="text-[12px] text-white/80 mb-2 font-['Inter']">Total Income</p>
            <p className="text-[20px] font-bold text-white font-['Segoe_UI']">₱{income.toLocaleString()}</p>
          </div>
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[20px] p-4 border border-white/20 shadow-lg text-center">
            <p className="text-[12px] text-white/80 mb-2 font-['Inter']">Total Expense</p>
            <p className="text-[20px] font-bold text-white font-['Segoe_UI']">₱{expense.toLocaleString()}</p>
          </div>
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[20px] p-4 border border-white/20 shadow-lg text-center">
            <p className="text-[12px] text-white/80 mb-2 font-['Inter']">Budget</p>
            <p className="text-[20px] font-bold text-white font-['Segoe_UI']">₱{budgetTotal.toLocaleString()}</p>
          </div>
        </div>

        {/* Budget Progress */}
        <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-6 mb-6 border border-white/20 shadow-xl">
          <h3 className="text-[18px] font-bold text-white mb-4 font-['Inter']">Budget Utilization</h3>
          <div className="mb-2">
            <div className="flex justify-between text-white mb-1">
              <span className="text-[14px]">₱{expense.toLocaleString()} used</span>
              <span className="text-[14px]">₱{budgetTotal.toLocaleString()} budget</span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-4 overflow-hidden">
              <div
                className="bg-[#3daf13] h-full rounded-full"
                style={{ width: `${Math.min((expense / budgetTotal) * 100, 100)}%` }}
              />
            </div>
          </div>
          <p className="text-[14px] text-white/90 mt-2">
            {expense > budgetTotal
              ? `Over budget by ₱${(expense - budgetTotal).toLocaleString()}`
              : `Remaining: ₱${(budgetTotal - expense).toLocaleString()}`}
          </p>
        </div>

        {/* Comparison Chart */}
        <div className="mb-6">
          <h2 className="text-[20px] font-extrabold text-white mb-4 font-['Inter']">Last Harvest vs Current</h2>
          
          <div className="backdrop-blur-[30px] bg-[#f6f8ff]/90 rounded-[26px] p-6 mb-4 border border-white/20 shadow-xl">
            <h3 className="text-[16px] font-bold text-[#123605] mb-4 font-['Inter']">
              Performance Comparison (₱ thousands)
            </h3>
            
            <div className="h-[250px] mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="lastHarvest" fill="#14b8a6" name="Last Harvest" />
                  <Bar dataKey="current" fill="#065f46" name="Current Season" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="text-center pt-4 border-t border-black/10">
              <p className="text-[14px] text-black/70 font-['Inter']">
                {income > 0 
                  ? `Current net profit: ₱${netProfit.toLocaleString()}`
                  : "No income recorded yet"}
              </p>
            </div>
          </div>
        </div>

        {/* Expense Breakdown */}
        {expense > 0 && (
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-6 mb-6 border border-white/20 shadow-xl">
            <h3 className="text-[18px] font-bold text-white mb-4 font-['Inter']">Expense Breakdown</h3>
            {["Labor", "Fertilizer", "Others"].map((type) => {
              const typeExpenses = cropTransactions.filter(
                (t) => t.type === "expense" && t.expenseType === type
              );
              const typeTotal = typeExpenses.reduce((sum, t) => sum + t.amount, 0);
              const percentage = expense > 0 ? (typeTotal / expense) * 100 : 0;

              if (typeTotal === 0) return null;

              return (
                <div key={type} className="mb-3">
                  <div className="flex justify-between text-white mb-1">
                    <span className="text-[14px]">{type}</span>
                    <span className="text-[14px] font-bold">₱{typeTotal.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-white/30 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-[#e31616] h-full rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-[12px] text-white/80 mt-1">{percentage.toFixed(1)}% of total expenses</p>
                </div>
              );
            })}
          </div>
        )}

        {/* AI Insight Card */}
        {expense > 0 && (
          <div className="backdrop-blur-[30px] bg-[#d9d9d9] rounded-[20px] p-5 border border-white/20 shadow-xl">
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0">
                <span className="text-[20px]">💡</span>
              </div>
              <div>
                <p className="text-[16px] font-semibold text-black mb-1 font-['Inter']">
                  AI Insight:
                </p>
                <p className="text-[14px] font-light text-black font-['Inter']">
                  {expense > budgetTotal
                    ? "You have exceeded your budget. Consider optimizing resource allocation for better cost efficiency."
                    : netProfit > 0
                    ? `Great job! You're on track for a profitable harvest with a current net profit of ₱${netProfit.toLocaleString()}.`
                    : "Continue tracking your expenses and income to maintain financial health."}
                </p>
              </div>
            </div>
          </div>
        )}

        {expense === 0 && income === 0 && (
          <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-8 border border-white/20 shadow-xl text-center">
            <p className="text-[16px] text-white font-['Inter']">
              No financial data yet. Start adding transactions to see insights and analytics.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
