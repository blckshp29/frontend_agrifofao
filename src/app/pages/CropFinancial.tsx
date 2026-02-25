import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Plus, TrendingUp, TrendingDown, Edit2, Trash2, X } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Cell } from "recharts";
import { useApp } from "../context/AppContext";

export function CropFinancial() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { crops, transactions, addTransaction, updateTransaction, deleteTransaction } = useApp();
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [transactionType, setTransactionType] = useState<"income" | "expense" | "budget">("income");
  const [editingTransaction, setEditingTransaction] = useState<any>(null);
  
  const [budgetForm, setBudgetForm] = useState({ amount: "" });
  const [incomeForm, setIncomeForm] = useState({ description: "", amount: "" });
  const [expenseForm, setExpenseForm] = useState({
    type: "Labor" as "Labor" | "Fertilizer" | "Others",
    description: "",
    quantity: "",
    amount: "",
  });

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

  const chartData = [
    { name: "Income", value: income / 1000 },
    { name: "Expense", value: expense / 1000 },
    { name: "Budget", value: budgetTotal / 1000 },
  ];

  const handleAddTransaction = async () => {
    if (transactionType === "budget") {
      if (!budgetForm.amount) {
        alert("Please enter an amount");
        return;
      }
      try {
        await addTransaction({
          cropId: crop.id,
          type: "budget",
          amount: parseFloat(budgetForm.amount),
        });
        setBudgetForm({ amount: "" });
        setShowAddModal(false);
      } catch (error: any) {
        alert(error?.message || "Failed to add transaction");
      }
    } else if (transactionType === "income") {
      if (!incomeForm.description || !incomeForm.amount) {
        alert("Please fill in all fields (Description and Amount)");
        return;
      }
      try {
        await addTransaction({
          cropId: crop.id,
          type: "income",
          description: incomeForm.description,
          amount: parseFloat(incomeForm.amount),
        });
        setIncomeForm({ description: "", amount: "" });
        setShowAddModal(false);
        setTransactionType("income");
      } catch (error: any) {
        alert(error?.message || "Failed to add transaction");
      }
    } else if (transactionType === "expense") {
      if (!expenseForm.description || !expenseForm.quantity || !expenseForm.amount) {
        alert("Please fill in all fields (Type, Description, Quantity, and Amount)");
        return;
      }
      try {
        await addTransaction({
          cropId: crop.id,
          type: "expense",
          description: expenseForm.description,
          amount: parseFloat(expenseForm.amount),
          expenseType: expenseForm.type,
          quantity: parseFloat(expenseForm.quantity),
        });
        setExpenseForm({ type: "Labor", description: "", quantity: "", amount: "" });
        setShowAddModal(false);
        setTransactionType("income");
      } catch (error: any) {
        alert(error?.message || "Failed to add transaction");
      }
    }
  };

  const handleEditTransaction = async () => {
    if (!editingTransaction) return;
    
    try {
      if (editingTransaction.type === "income") {
        await updateTransaction(editingTransaction.id, {
          description: incomeForm.description,
          amount: parseFloat(incomeForm.amount),
        });
      } else if (editingTransaction.type === "expense") {
        await updateTransaction(editingTransaction.id, {
          description: expenseForm.description,
          amount: parseFloat(expenseForm.amount),
          expenseType: expenseForm.type,
          quantity: parseFloat(expenseForm.quantity),
        });
      }

      setShowEditModal(false);
      setEditingTransaction(null);
    } catch (error: any) {
      alert(error?.message || "Failed to update transaction");
    }
  };

  const openEditModal = (transaction: any) => {
    setEditingTransaction(transaction);
    if (transaction.type === "income") {
      setIncomeForm({
        description: transaction.description || "",
        amount: transaction.amount.toString(),
      });
    } else if (transaction.type === "expense") {
      setExpenseForm({
        type: transaction.expenseType || "Labor",
        description: transaction.description || "",
        quantity: transaction.quantity?.toString() || "",
        amount: transaction.amount.toString(),
      });
    }
    setShowEditModal(true);
  };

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

      <div className="relative z-10 px-6 py-8 max-w-md mx-auto pb-24">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate(`/crop/${id}`)} className="p-2">
            <ArrowLeft className="w-8 h-8 text-white" />
          </button>
          <h1 className="text-[29px] font-extrabold text-white font-['Inter']">Financials</h1>
        </div>

        {/* Net Profit Card */}
        <div className="backdrop-blur-[30px] bg-[#7ad05a]/70 rounded-[26px] p-6 mb-6 border border-white/20 shadow-xl">
          <p className="text-[16px] font-light text-white mb-2 font-['Inter']">Net Profit</p>
          <p className="text-[48px] font-bold text-white mb-3 font-['Segoe_UI']">₱{netProfit.toLocaleString()}.00</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <p className="text-[15px] text-white font-['Segoe_UI']">₱{income.toLocaleString()}.00</p>
            </div>
            <div className="flex items-center gap-1">
              <TrendingDown className="w-4 h-4 text-red-400" />
              <p className="text-[15px] text-white font-['Segoe_UI']">₱{expense.toLocaleString()}.00</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[15px] text-white/80 font-['Segoe_UI']">Budget:</span>
              <p className="text-[15px] text-white font-['Segoe_UI']">₱{budgetTotal.toLocaleString()}.00</p>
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
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="value" fill="#3DAF13" name="Amount (₱ thousands)" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.name === "Budget" ? "#1729a3" : entry.name === "Income" ? "#3DAF13" : "#e31616"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Transactions */}
        <div>
          <h3 className="text-[20px] font-extrabold text-white mb-4 font-['Inter']">Transactions</h3>
          <div className="backdrop-blur-[30px] bg-white/90 rounded-[15px] overflow-hidden border border-white/20 shadow-xl">
            {cropTransactions.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-[16px] font-light text-black font-['Inter']">No transactions yet. Tap + to add.</p>
              </div>
            ) : (
              cropTransactions.map((transaction, index) => (
                <div key={transaction.id}>
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-[15px] font-extrabold text-black/80 font-['Inter']">
                          {transaction.type === "budget" ? "Budget Update" : transaction.description}
                        </p>
                        {transaction.type === "expense" && transaction.expenseType && (
                          <span className="text-[11px] bg-gray-200 px-2 py-0.5 rounded-full text-black/60">
                            {transaction.expenseType}
                          </span>
                        )}
                      </div>
                      <p className="text-[13px] font-light text-black/80 font-['Inter']">
                        {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)} • 
                        {transaction.quantity && ` Qty: ${transaction.quantity} • `}
                        {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <p
                        className={`text-[18px] font-bold font-['Segoe_UI'] ${
                          transaction.type === "income"
                            ? "text-[#3daf13]"
                            : transaction.type === "expense"
                            ? "text-[#e31616]"
                            : "text-[#1729a3]"
                        }`}
                      >
                        {transaction.type === "income" ? "+" : transaction.type === "expense" ? "-" : ""}
                        ₱{transaction.amount.toLocaleString()}.00
                      </p>
                      {transaction.type !== "budget" && (
                        <div className="flex gap-1">
                          <button
                            onClick={() => openEditModal(transaction)}
                            className="p-1.5 hover:bg-gray-200 rounded"
                          >
                            <Edit2 className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={async () => {
                              try {
                                await deleteTransaction(transaction.id);
                              } catch (error: any) {
                                alert(error?.message || "Failed to delete transaction");
                              }
                            }}
                            className="p-1.5 hover:bg-gray-200 rounded"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  {index < cropTransactions.length - 1 && <div className="h-px bg-black/10 mx-4" />}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-8 right-8 w-12 h-12 bg-[#3DAF13] rounded-full shadow-xl flex items-center justify-center z-20 border border-black"
      >
        <Plus className="w-8 h-8 text-white" />
      </button>

      {/* Add Transaction Modal - Type Selection */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6 overflow-y-auto">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] font-bold text-black font-['Inter']">Add Transaction</h2>
              <button onClick={() => { setShowAddModal(false); setTransactionType("income"); }}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            {/* Radio Button Type Selection */}
            <div className="mb-6">
              <label className="text-[14px] font-medium text-black block mb-3 font-['Inter']">Transaction Type</label>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border-2 border-black/20 rounded-[15px] cursor-pointer hover:bg-black/5 transition-all">
                  <input
                    type="radio"
                    name="transactionType"
                    value="income"
                    checked={transactionType === "income"}
                    onChange={(e) => setTransactionType(e.target.value as any)}
                    className="w-5 h-5 accent-[#3daf13]"
                  />
                  <div className="flex-1">
                    <p className="text-[16px] font-bold text-[#3daf13] font-['Inter']">Income</p>
                    <p className="text-[12px] text-black/60">Add earnings from harvest, sales, etc.</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-black/20 rounded-[15px] cursor-pointer hover:bg-black/5 transition-all">
                  <input
                    type="radio"
                    name="transactionType"
                    value="expense"
                    checked={transactionType === "expense"}
                    onChange={(e) => setTransactionType(e.target.value as any)}
                    className="w-5 h-5 accent-[#e31616]"
                  />
                  <div className="flex-1">
                    <p className="text-[16px] font-bold text-[#e31616] font-['Inter']">Expense</p>
                    <p className="text-[12px] text-black/60">Add costs for labor, fertilizer, etc.</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border-2 border-black/20 rounded-[15px] cursor-pointer hover:bg-black/5 transition-all">
                  <input
                    type="radio"
                    name="transactionType"
                    value="budget"
                    checked={transactionType === "budget"}
                    onChange={(e) => setTransactionType(e.target.value as any)}
                    className="w-5 h-5 accent-[#1729a3]"
                  />
                  <div className="flex-1">
                    <p className="text-[16px] font-bold text-[#1729a3] font-['Inter']">Budget</p>
                    <p className="text-[12px] text-black/60">Update or add to budget</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Dynamic Form Based on Selection */}
            {transactionType === "budget" && (
              <div className="mb-6">
                <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Amount (₱)</label>
                <input
                  type="number"
                  value={budgetForm.amount}
                  onChange={(e) => setBudgetForm({ amount: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  placeholder="0.00"
                />
              </div>
            )}

            {transactionType === "income" && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Description</label>
                  <input
                    type="text"
                    value={incomeForm.description}
                    onChange={(e) => setIncomeForm({ ...incomeForm, description: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                    placeholder="e.g., Harvest sale"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Amount (₱)</label>
                  <input
                    type="number"
                    value={incomeForm.amount}
                    onChange={(e) => setIncomeForm({ ...incomeForm, amount: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}

            {transactionType === "expense" && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Type</label>
                  <select
                    value={expenseForm.type}
                    onChange={(e) => setExpenseForm({ ...expenseForm, type: e.target.value as any })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  >
                    <option value="Labor">Labor</option>
                    <option value="Fertilizer">Fertilizer</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Description</label>
                  <input
                    type="text"
                    value={expenseForm.description}
                    onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                    placeholder="e.g., Seeds, Workers"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">
                    Quantity {expenseForm.type === "Labor" && "(number of laborers)"}
                    {expenseForm.type === "Fertilizer" && "(sacks/kg)"}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={expenseForm.quantity}
                    onChange={(e) => setExpenseForm({ ...expenseForm, quantity: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Amount (₱)</label>
                  <input
                    type="number"
                    value={expenseForm.amount}
                    onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => { setShowAddModal(false); setTransactionType("income"); }}
                className="flex-1 py-3 bg-gray-300 rounded-[15px] text-black text-[16px] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTransaction}
                className="flex-1 py-3 bg-[#238f0e] rounded-[15px] text-white text-[16px] font-bold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingTransaction && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6 overflow-y-auto">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] font-bold text-black font-['Inter']">
                Edit {editingTransaction.type.charAt(0).toUpperCase() + editingTransaction.type.slice(1)}
              </h2>
              <button onClick={() => { setShowEditModal(false); setEditingTransaction(null); }}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>
            
            {editingTransaction.type === "income" ? (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Description</label>
                  <input
                    type="text"
                    value={incomeForm.description}
                    onChange={(e) => setIncomeForm({ ...incomeForm, description: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Amount (₱)</label>
                  <input
                    type="number"
                    value={incomeForm.amount}
                    onChange={(e) => setIncomeForm({ ...incomeForm, amount: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Type</label>
                  <select
                    value={expenseForm.type}
                    onChange={(e) => setExpenseForm({ ...expenseForm, type: e.target.value as any })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  >
                    <option value="Labor">Labor</option>
                    <option value="Fertilizer">Fertilizer</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Description</label>
                  <input
                    type="text"
                    value={expenseForm.description}
                    onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Quantity</label>
                  <input
                    type="number"
                    value={expenseForm.quantity}
                    onChange={(e) => setExpenseForm({ ...expenseForm, quantity: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  />
                </div>
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Amount (₱)</label>
                  <input
                    type="number"
                    value={expenseForm.amount}
                    onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  />
                </div>
              </div>
            )}
            
            <div className="flex gap-3">
              <button
                onClick={() => { setShowEditModal(false); setEditingTransaction(null); }}
                className="flex-1 py-3 bg-gray-300 rounded-[15px] text-black text-[16px] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleEditTransaction}
                className="flex-1 py-3 bg-[#238f0e] rounded-[15px] text-white text-[16px] font-bold"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
