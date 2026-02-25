import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Plus, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

export function Financials() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    type: "income",
    description: "",
    amount: "",
  });
  const [transactions, setTransactions] = useState([
    { id: 1, description: "seeds", type: "expense", amount: 1800, date: "Today" },
    { id: 2, description: "fertilizer", type: "expense", amount: 500, date: "Today" },
    { id: 3, description: "labor", type: "expense", amount: 2000, date: "Today" },
    { id: 4, description: "sacks", type: "income", amount: 80000, date: "Today" },
  ]);

  const totalIncome = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const netProfit = totalIncome - totalExpense;

  const chartData = [
    { name: "Income", value: totalIncome / 1000 },
    { name: "Expense", value: totalExpense / 1000 },
  ];

  const handleAddTransaction = () => {
    if (formData.description && formData.amount) {
      const newTransaction = {
        id: Date.now(),
        description: formData.description,
        type: formData.type,
        amount: parseFloat(formData.amount),
        date: "Today",
      };
      setTransactions([newTransaction, ...transactions]);
      setFormData({ type: "income", description: "", amount: "" });
      setShowModal(false);
    }
  };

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
      <div className="relative z-10 px-6 py-8 max-w-md mx-auto pb-24">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate("/")} className="p-2">
            <ArrowLeft className="w-8 h-8 text-white" />
          </button>
          <h1 className="text-[29px] font-extrabold text-white font-['Inter']">Financials</h1>
        </div>

        {/* Net Profit Card */}
        <div className="backdrop-blur-[30px] bg-[#7ad05a]/70 rounded-[26px] p-6 mb-6 border border-white/20 shadow-xl">
          <p className="text-[16px] font-light text-white mb-2 font-['Inter']">Net Profit (Season)</p>
          <p className="text-[48px] font-bold text-white mb-3 font-['Segoe_UI']">₱{netProfit.toLocaleString()}.00</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <p className="text-[15px] text-white font-['Segoe_UI']">₱{totalIncome.toLocaleString()}.00</p>
            </div>
            <div className="flex items-center gap-1">
              <TrendingDown className="w-4 h-4 text-red-400" />
              <p className="text-[15px] text-white font-['Segoe_UI']">₱{totalExpense.toLocaleString()}.00</p>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="backdrop-blur-[30px] bg-white/90 rounded-[15px] p-6 mb-6 border border-white/20 shadow-xl">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Bar dataKey="value" fill="#3DAF13" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Transactions */}
        <div>
          <h3 className="text-[20px] font-extrabold text-white mb-4 font-['Inter']">Transactions</h3>
          <div className="backdrop-blur-[30px] bg-white/90 rounded-[15px] overflow-hidden border border-white/20 shadow-xl">
            {transactions.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-[16px] font-light text-black font-['Inter']">No records yet. Tap + to add.</p>
              </div>
            ) : (
              transactions.map((transaction, index) => (
                <div key={transaction.id}>
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[15px] font-extrabold text-black/80 font-['Inter']">{transaction.description}</p>
                        <p className="text-[13px] font-light text-black/80 font-['Inter']">
                          {transaction.type === "income" ? "Income" : "Expense"} • {transaction.date}
                        </p>
                      </div>
                      <p
                        className={`text-[18px] font-bold font-['Segoe_UI'] ${
                          transaction.type === "income" ? "text-[#3daf13]" : "text-[#e31616]"
                        }`}
                      >
                        {transaction.type === "income" ? "+" : "-"} ₱{transaction.amount.toLocaleString()}.00
                      </p>
                    </div>
                  </div>
                  {index < transactions.length - 1 && <div className="h-px bg-black/10 mx-4" />}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-8 right-8 w-12 h-12 bg-[#3DAF13] rounded-full shadow-xl flex items-center justify-center z-20 border border-black"
      >
        <Plus className="w-8 h-8 text-white" />
      </button>

      {/* Add Transaction Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[35px] p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-[29px] font-medium text-[#1d1a1a] mb-6 font-['Inter']">Add Record</h2>

            <div className="mb-4">
              <label className="text-[16px] font-light text-black block mb-2 font-['Inter']">Type</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setFormData({ ...formData, type: "income" })}
                  className={`flex-1 py-3 px-4 rounded-[5px] border ${
                    formData.type === "income"
                      ? "bg-[#e8def8] border-[#cac4d0]"
                      : "bg-transparent border-[#cac4d0]"
                  }`}
                >
                  <span className="text-[14px] font-medium text-[#49454f]">Income</span>
                </button>
                <button
                  onClick={() => setFormData({ ...formData, type: "expense" })}
                  className={`flex-1 py-3 px-4 rounded-[5px] border ${
                    formData.type === "expense"
                      ? "bg-[#e8def8] border-[#cac4d0]"
                      : "bg-transparent border-[#cac4d0]"
                  }`}
                >
                  <span className="text-[14px] font-medium text-[#49454f]">Expense</span>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-[16px] font-light text-black block mb-2 font-['Inter']">Description</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="e.g., Fertilizer, Seed"
                className="w-full px-4 py-3 bg-[#d9d9d9] border border-black rounded-[15px] text-black placeholder:text-black/40"
              />
            </div>

            <div className="mb-6">
              <label className="text-[16px] font-light text-black block mb-2 font-['Inter']">Amount (₱)</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                className="w-full px-4 py-3 bg-[#d9d9d9] border border-black rounded-[15px] text-black placeholder:text-black/40"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddTransaction}
                className="flex-1 py-4 bg-[#238f0e] rounded-[15px] text-white text-[24px] font-extrabold font-['SF_Pro']"
              >
                Add Transaction
              </button>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="w-full mt-3 py-2 text-[16px] font-light text-black font-['Inter']"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
