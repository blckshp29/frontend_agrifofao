import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

export function Schedule() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    projectType: "",
    date: "",
    title: "",
    zone: "",
    notes: "",
    requiresDryWeather: false,
  });

  const handleSubmit = () => {
    // Handle form submission
    setShowModal(false);
    setFormData({
      projectType: "",
      date: "",
      title: "",
      zone: "",
      notes: "",
      requiresDryWeather: false,
    });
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
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate("/")} className="p-2">
            <ArrowLeft className="w-8 h-8 text-white" />
          </button>
          <h1 className="text-[29px] font-extrabold text-white font-['Inter']">Schedule</h1>
        </div>

        {/* Add Project Button */}
        <button
          onClick={() => setShowModal(true)}
          className="w-full bg-[#54811b] rounded-[15px] py-4 mb-6 text-[24px] font-extrabold text-white font-['Inter']"
        >
          +Add Project
        </button>

        {/* Project List - Empty State or Projects */}
        <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-6 border border-white/20 shadow-xl">
          <p className="text-white text-center font-['Inter']">No projects scheduled yet. Click "+Add Project" to get started.</p>
        </div>
      </div>

      {/* New Project Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-[#d9d9d9] rounded-[20px] p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-[17px] font-bold text-[#123605] mb-6 font-['Inter']">New Project</h2>

            <div className="mb-4">
              <label className="text-[11px] text-[#123605] block mb-2 font-['Inter']">Project Type</label>
              <input
                type="text"
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-4 py-2 bg-[#d9d9d9] border border-black rounded-[8px] text-black"
                placeholder="e.g., Rice, Corn"
              />
            </div>

            <div className="mb-4">
              <label className="text-[11px] text-[#123605] block mb-2 font-['Inter']">Select Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 bg-[#d9d9d9] border border-black rounded-[8px] text-black"
              />
            </div>

            <div className="mb-4">
              <label className="text-[11px] text-[#123605] block mb-2 font-['Inter']">Project Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 bg-[#d9d9d9] border border-black rounded-[8px] text-black"
                placeholder="e.g., Land Preparation"
              />
            </div>

            <div className="mb-4">
              <label className="text-[11px] text-[#123605] block mb-2 font-['Inter']">Zone</label>
              <input
                type="text"
                value={formData.zone}
                onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                className="w-32 px-4 py-2 bg-[#d9d9d9] border border-black rounded-[8px] text-black"
                placeholder="A, B, C..."
              />
            </div>

            <div className="mb-4">
              <label className="text-[11px] text-[#123605] block mb-2 font-['Inter']">Notes (Optional)</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 bg-[#d9d9d9] border border-black rounded-[8px] text-black h-16 resize-none"
                placeholder="Additional notes..."
              />
            </div>

            <div className="mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.requiresDryWeather}
                  onChange={(e) => setFormData({ ...formData, requiresDryWeather: e.target.checked })}
                  className="w-5 h-5"
                />
                <span className="text-[11px] text-[#123605] font-['Inter']">Requires dry weather</span>
              </label>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 bg-[#e8def8] rounded-[4px] text-[14px] font-medium text-[#4a4459]"
              >
                cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-[#2c7e0e] rounded-[4px] text-[14px] font-medium text-white"
              >
                start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
