import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Calendar, DollarSign, BarChart3, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useState } from "react";

export function CropDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { crops, deleteCrop, schedules } = useApp();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const crop = crops.find((c) => c.id === id);
  const cropSchedule = schedules.find((s) => s.cropId === id);

  if (!crop) {
    return (
      <div className="min-h-screen bg-[#7ad05a] flex items-center justify-center">
        <p className="text-white text-xl">Crop not found</p>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await deleteCrop(crop.id);
      navigate("/");
    } catch (error: any) {
      alert(error?.message || "Failed to delete crop");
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
      <div className="relative z-10 px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate("/")} className="p-2">
              <ArrowLeft className="w-8 h-8 text-white" />
            </button>
            <div>
              <h1 className="text-[29px] font-extrabold text-white font-['Inter']">{crop.cropType}</h1>
              <p className="text-[16px] text-white/90 font-['Inter']">{crop.fieldName}</p>
            </div>
          </div>
          <button onClick={() => setShowDeleteConfirm(true)} className="p-2">
            <Trash2 className="w-6 h-6 text-red-400" />
          </button>
        </div>

        {/* Crop Info Card */}
        <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-6 mb-6 border border-white/20 shadow-xl">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[14px] text-white/80 font-['Inter']">Budget</p>
              <p className="text-[24px] font-bold text-white font-['Inter']">₱{crop.budget.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[14px] text-white/80 font-['Inter']">Size</p>
              <p className="text-[24px] font-bold text-white font-['Inter']">{crop.size} ha</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => navigate(`/crop/${crop.id}/schedule`)}
            className="w-full backdrop-blur-[30px] bg-white/20 rounded-[20px] p-6 border border-white/20 shadow-lg flex items-center gap-4 hover:bg-white/30 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-[#54811b] flex items-center justify-center">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-[20px] font-extrabold text-white font-['Inter']">Schedule</h3>
              <p className="text-[14px] text-white/80 font-['Inter']">
                {cropSchedule ? "View farm cycle" : "Set up farming schedule"}
              </p>
            </div>
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() => navigate(`/crop/${crop.id}/financial`)}
            className="w-full backdrop-blur-[30px] bg-white/20 rounded-[20px] p-6 border border-white/20 shadow-lg flex items-center gap-4 hover:bg-white/30 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-[#238f0e] flex items-center justify-center">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-[20px] font-extrabold text-white font-['Inter']">Financial</h3>
              <p className="text-[14px] text-white/80 font-['Inter']">Track income and expenses</p>
            </div>
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() => navigate(`/crop/${crop.id}/insight`)}
            className="w-full backdrop-blur-[30px] bg-white/20 rounded-[20px] p-6 border border-white/20 shadow-lg flex items-center gap-4 hover:bg-white/30 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-[#1729a3] flex items-center justify-center">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-[20px] font-extrabold text-white font-['Inter']">Insight</h3>
              <p className="text-[14px] text-white/80 font-['Inter']">View analytics and reports</p>
            </div>
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-sm shadow-2xl">
            <h2 className="text-[20px] font-bold text-black mb-4 font-['Inter']">Delete Crop?</h2>
            <p className="text-[14px] text-black/70 mb-6 font-['Inter']">
              This will permanently delete {crop.fieldName} and all associated data including schedules and transactions.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-3 bg-gray-300 rounded-[15px] text-black text-[16px] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-3 bg-red-600 rounded-[15px] text-white text-[16px] font-bold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
