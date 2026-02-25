import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Calendar as CalendarIcon, Check, X } from "lucide-react";
import { useApp } from "../context/AppContext";

const SEED_VARIETIES = [
  "NSIC 222 (Triple 2)",
  "NSIC Rc 160",
  "NSIC Rc 216",
  "PSB Rc 82",
  "NSIC Rc 238",
  "Other"
];

const TASK_TYPES = [
  { value: "land_preparation", label: "Land Preparation" },
  { value: "planting", label: "Planting" },
  { value: "fertilization", label: "Fertilization" },
  { value: "irrigation", label: "Irrigation" },
  { value: "pest_control", label: "Pest Control" },
  { value: "harvesting", label: "Harvesting" },
];

export function CropSchedule() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { crops, schedules, addSchedule, loading, setLoading } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({
    fieldName: "",
    soilType: "Paddy" as "Clay" | "Loam" | "Sand" | "Paddy",
    seedVariety: SEED_VARIETIES[0],
    seedClassification: "Certified" as "Certified" | "Registered" | "Hybrid",
    taskType: TASK_TYPES[0].value,
    startDate: "",
  });

  const crop = crops.find((c) => c.id === id);
  const schedule = schedules.find((s) => s.cropId === id);

  if (!crop) {
    return (
      <div className="min-h-screen bg-[#7ad05a] flex items-center justify-center">
        <p className="text-white text-xl">Crop not found</p>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!scheduleForm.fieldName || !scheduleForm.startDate) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);
    setShowModal(false);

    try {
      await addSchedule({
        cropId: crop.id,
        fieldName: scheduleForm.fieldName,
        soilType: scheduleForm.soilType,
        seedVariety: scheduleForm.seedVariety,
        seedClassification: scheduleForm.seedClassification,
        taskType: scheduleForm.taskType,
        startDate: scheduleForm.startDate,
      });

      setScheduleForm({
        fieldName: "",
        soilType: "Paddy",
        seedVariety: SEED_VARIETIES[0],
        seedClassification: "Certified",
        taskType: TASK_TYPES[0].value,
        startDate: "",
      });
    } catch (error: any) {
      alert(error?.message || "Failed to generate schedule. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#7ad05a] relative flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 backdrop-blur-[30px] bg-white/90 rounded-[24px] p-8 shadow-2xl">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 border-4 border-[#54811b] border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-[20px] font-bold text-black font-['Inter']">Calculating Schedule...</p>
            <p className="text-[14px] text-black/70 mt-2 font-['Inter']">Our system is analyzing your farm data</p>
          </div>
        </div>
      </div>
    );
  }

  if (!schedule) {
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
            <h1 className="text-[29px] font-extrabold text-white font-['Inter']">Schedule</h1>
          </div>

          <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-8 mb-6 border border-white/20 shadow-xl text-center">
            <CalendarIcon className="w-16 h-16 text-white mx-auto mb-4" />
            <p className="text-[18px] text-white font-['Inter'] mb-6">
              No schedule set yet. Click START to create your farming schedule.
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-[#54811b] px-8 py-4 rounded-[15px] text-white text-[20px] font-bold shadow-lg"
            >
              START
            </button>
          </div>
        </div>

        {/* Schedule Form Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6 overflow-y-auto">
            <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl my-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[24px] font-bold text-black font-['Inter']">Create Schedule</h2>
                <button onClick={() => setShowModal(false)}>
                  <X className="w-6 h-6 text-black" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Field's Name</label>
                  <input
                    type="text"
                    value={scheduleForm.fieldName}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, fieldName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                    placeholder="e.g., Field A"
                  />
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Soil Type</label>
                  <select
                    value={scheduleForm.soilType}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, soilType: e.target.value as any })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  >
                    <option value="Clay">Clay</option>
                    <option value="Loam">Loam</option>
                    <option value="Sand">Sand</option>
                    <option value="Paddy">Paddy</option>
                  </select>
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Seed Variety</label>
                  <select
                    value={scheduleForm.seedVariety}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, seedVariety: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  >
                    {SEED_VARIETIES.map(variety => (
                      <option key={variety} value={variety}>{variety}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Seed Classification</label>
                  <select
                    value={scheduleForm.seedClassification}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, seedClassification: e.target.value as any })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  >
                    <option value="Certified">Certified</option>
                    <option value="Registered">Registered</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Task Type</label>
                  <select
                    value={scheduleForm.taskType}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, taskType: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  >
                    {TASK_TYPES.map((task) => (
                      <option key={task.value} value={task.value}>
                        {task.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">Start Date</label>
                  <input
                    type="date"
                    value={scheduleForm.startDate}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, startDate: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 bg-gray-300 rounded-[15px] text-black text-[16px] font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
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

  // Show Farm Cycle Timeline
  return (
    <div className="min-h-screen bg-[#54811b] relative overflow-auto">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-md mx-auto">
        <div className="bg-[#54811b] px-6 py-6">
          <div className="flex items-center gap-4 mb-2">
            <button onClick={() => navigate(`/crop/${id}`)} className="p-2">
              <ArrowLeft className="w-8 h-8 text-white" />
            </button>
            <div>
              <h1 className="text-[24px] font-bold text-white font-['Times_New_Roman']">Farm Cycle Tracker</h1>
              <p className="text-[16px] font-bold text-white/80 font-['Times_New_Roman']">
                {schedule.fieldName} • {crop.cropType}
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 pb-24 pt-6">
          {schedule.phases?.map((phase, index) => (
            <div key={index} className="relative mb-6">
              {index < (schedule.phases?.length || 0) - 1 && (
                <div className="absolute left-[35px] top-[70px] w-[2px] h-[80px] bg-[#54811b]/30" />
              )}

              <div className="flex gap-4">
                <div className={`w-[70px] h-[70px] rounded-full flex items-center justify-center flex-shrink-0 ${
                  phase.status === "upcoming" ? "bg-[#54811b]/50" : "bg-[#54811b]"
                }`}>
                  <span className="text-3xl">{phase.icon}</span>
                </div>

                <div className={`flex-1 backdrop-blur-[30px] rounded-[15px] p-4 border ${
                  phase.status === "today"
                    ? "bg-[#249f0b] border-[#249f0b]"
                    : "bg-[#d9d9d9] border-[#d9d9d9]"
                } ${phase.status === "upcoming" ? "opacity-60" : ""}`}>
                  <p className={`text-[13px] mb-1 font-['Times_New_Roman'] ${
                    phase.status === "today" ? "text-[#d3ba2b] font-bold" : "text-black"
                  }`}>
                    {new Date(phase.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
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

          <div className="mt-8 bg-[#cdc8c8] rounded-[10px] p-4 text-center">
            <p className="text-[20px] font-bold text-[#54811b] font-['Inter']">🏁 Harvest Complete</p>
          </div>
        </div>
      </div>
    </div>
  );
}

