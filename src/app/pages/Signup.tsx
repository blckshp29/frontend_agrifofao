import { useState } from "react";
import { useNavigate } from "react-router";
import { Sprout, X } from "lucide-react";
import { apiFetch } from "../lib/api";

const PHILIPPINES_PROVINCES = [
  "Abra", "Agusan del Norte", "Agusan del Sur", "Aklan", "Albay", "Antique",
  "Apayao", "Aurora", "Basilan", "Bataan", "Batanes", "Batangas", "Benguet",
  "Biliran", "Bohol", "Bukidnon", "Bulacan", "Cagayan", "Camarines Norte",
  "Camarines Sur", "Camiguin", "Capiz", "Catanduanes", "Cavite", "Cebu",
  "Cotabato", "Davao de Oro", "Davao del Norte", "Davao del Sur", "Davao Occidental",
  "Davao Oriental", "Dinagat Islands", "Eastern Samar", "Guimaras", "Ifugao",
  "Ilocos Norte", "Ilocos Sur", "Iloilo", "Isabela", "Kalinga", "La Union",
  "Laguna", "Lanao del Norte", "Lanao del Sur", "Leyte", "Maguindanao",
  "Marinduque", "Masbate", "Misamis Occidental", "Misamis Oriental",
  "Mountain Province", "Negros Occidental", "Negros Oriental", "Northern Samar",
  "Nueva Ecija", "Nueva Vizcaya", "Occidental Mindoro", "Oriental Mindoro",
  "Palawan", "Pampanga", "Pangasinan", "Quezon", "Quirino", "Rizal", "Romblon",
  "Samar", "Sarangani", "Siquijor", "Sorsogon", "South Cotabato",
  "Southern Leyte", "Sultan Kudarat", "Sulu", "Surigao del Norte",
  "Surigao del Sur", "Tarlac", "Tawi-Tawi", "Zambales", "Zamboanga del Norte",
  "Zamboanga del Sur", "Zamboanga Sibugay"
];

export function Signup() {
  const IS_DEV =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";
  const navigate = useNavigate();
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otpType, setOtpType] = useState<"email" | "phone">("email");
  const [otpCode, setOtpCode] = useState("");
  
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    username: "",
    password: "",
    birthdate: "",
    email: "",
    province: PHILIPPINES_PROVINCES[0],
    city: "",
    barangay: "",
    sex: "male" as "male" | "female",
  });

  const [verificationStatus, setVerificationStatus] = useState({
    emailVerified: IS_DEV,
    phoneVerified: IS_DEV,
  });

  const parseApiPayload = async (response: Response) => {
    const raw = await response.text();
    if (!raw) return {};
    try {
      return JSON.parse(raw);
    } catch {
      return { message: raw };
    }
  };

  const extractErrorMessage = (payload: any, fallback: string) => {
    const candidate = payload?.message ?? payload?.detail ?? payload?.error;
    if (!candidate) return fallback;
    if (typeof candidate === "string") return candidate;
    if (Array.isArray(candidate)) {
      const first = candidate[0];
      if (typeof first === "string") return first;
      if (first?.msg) return String(first.msg);
      return JSON.stringify(first);
    }
    if (candidate?.msg) return String(candidate.msg);
    try {
      return JSON.stringify(candidate);
    } catch {
      return fallback;
    }
  };

  const handleVerifyEmail = async () => {
    if (!formData.email) {
      alert("Please enter your email first");
      return;
    }
    if (IS_DEV) {
      setVerificationStatus((prev) => ({ ...prev, emailVerified: true }));
      alert("Development mode: email marked as verified.");
      return;
    }
    try {
      const response = await apiFetch("/otp/request", {
        method: "POST",
        body: JSON.stringify({
          type: "email",
          channel: "email",
          value: formData.email,
          email: formData.email,
        }),
      });
      const payload = await parseApiPayload(response);
      if (!response.ok) {
        const detail = extractErrorMessage(payload, "Failed to request email OTP");
        throw new Error(detail);
      }
      setOtpType("email");
      setShowOTPModal(true);
    } catch (error: any) {
      alert(error?.message || "Failed to request email OTP");
    }
  };

  const handleVerifyPhone = async () => {
    if (!formData.mobileNumber) {
      alert("Please enter your phone number first");
      return;
    }
    if (IS_DEV) {
      setVerificationStatus((prev) => ({ ...prev, phoneVerified: true }));
      alert("Development mode: phone marked as verified.");
      return;
    }
    try {
      const response = await apiFetch("/otp/request", {
        method: "POST",
        body: JSON.stringify({
          type: "phone",
          channel: "sms",
          value: formData.mobileNumber,
          mobileNumber: formData.mobileNumber,
          phone: formData.mobileNumber,
          phoneNumber: formData.mobileNumber,
        }),
      });
      const payload = await parseApiPayload(response);
      if (!response.ok) {
        const detail = extractErrorMessage(payload, "Failed to request phone OTP");
        throw new Error(detail);
      }
      setOtpType("phone");
      setShowOTPModal(true);
    } catch (error: any) {
      alert(error?.message || "Failed to request phone OTP");
    }
  };

  const handleVerifyOTP = async () => {
    if (!otpCode) {
      alert("Please enter the OTP code");
      return;
    }

    try {
      const response = await apiFetch("/otp/verify", {
        method: "POST",
        body: JSON.stringify({
          type: otpType,
          channel: otpType === "email" ? "email" : "sms",
          value: otpType === "email" ? formData.email : formData.mobileNumber,
          email: otpType === "email" ? formData.email : undefined,
          mobileNumber: otpType === "phone" ? formData.mobileNumber : undefined,
          phone: otpType === "phone" ? formData.mobileNumber : undefined,
          otp: otpCode,
          code: otpCode,
        }),
      });
      const payload = await parseApiPayload(response);
      if (!response.ok) {
        const detail = extractErrorMessage(payload, "OTP verification failed");
        throw new Error(detail);
      }

      if (otpType === "email") {
        setVerificationStatus({ ...verificationStatus, emailVerified: true });
        alert("Email verified successfully!");
      } else {
        setVerificationStatus({ ...verificationStatus, phoneVerified: true });
        alert("Phone number verified successfully!");
      }

      setShowOTPModal(false);
      setOtpCode("");
    } catch (error: any) {
      alert(error?.message || "OTP verification failed");
    }
  };

  const handleSignup = async () => {
    if (!formData.fullName || !formData.mobileNumber || !formData.username || !formData.password ||
        !formData.birthdate || !formData.email || !formData.city || !formData.barangay) {
      alert("Please fill in all required fields");
      return;
    }

    if (!IS_DEV && (!verificationStatus.emailVerified || !verificationStatus.phoneVerified)) {
      alert("Please verify both your email and phone number");
      return;
    }

    try {
      const sexValue = formData.sex === "male" ? "M" : "F";
      const dateOnlyBirthdate = (formData.birthdate || "").split("T")[0];
      const birthdateDMY = dateOnlyBirthdate
        ? `${dateOnlyBirthdate.split("-")[2]}/${dateOnlyBirthdate.split("-")[1]}/${dateOnlyBirthdate.split("-")[0]}`
        : "";
      const registerPayload = {
        full_name: formData.fullName,
        username: formData.username,
        password: formData.password,
        email: formData.email,
        mobile_number: formData.mobileNumber,
        province: formData.province,
        city: formData.city,
        barangay: formData.barangay,
        sex: sexValue,
        birthdate: birthdateDMY,
      };
      const response = await apiFetch("/register", {
        method: "POST",
        body: JSON.stringify(registerPayload),
      });
      const payload = await parseApiPayload(response);
      if (!response.ok) {
        const detail = extractErrorMessage(
          payload,
          `Signup failed (HTTP ${response.status})`
        );
        throw new Error(detail);
      }
      alert("Account created successfully!");
      navigate("/login");
    } catch (error: any) {
      const fallback =
        typeof error === "string"
          ? error
          : error?.message || JSON.stringify(error) || "Signup failed";
      alert(fallback);
    }
  };

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-auto flex items-center justify-center py-8">
      <div
        className="absolute inset-0 blur-[20px]"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-6">
        <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-8 border border-white/20 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-[30px] border-2 border-white/40 flex items-center justify-center">
              <Sprout className="w-12 h-12 text-white" strokeWidth={1.5} />
            </div>
          </div>

          <h1 className="text-[32px] font-bold text-white text-center mb-8 font-['Inter']">
            Join FOFAO
          </h1>

          <div className="space-y-4 mb-6">
            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Full Name *</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="Juan Dela Cruz"
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Mobile Number *</label>
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                  className="flex-1 px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                  placeholder="+63 912 345 6789"
                />
                <button
                  onClick={handleVerifyPhone}
                  className={`px-4 py-2 rounded-[16px] text-[12px] font-bold ${
                    verificationStatus.phoneVerified
                      ? "bg-green-600 text-white"
                      : "bg-white/90 text-black"
                  }`}
                >
                  {verificationStatus.phoneVerified ? "✓ Verified" : "Verify"}
                </button>
              </div>
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Username *</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="farmer123"
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Password *</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="Enter password"
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Birthdate *</label>
              <input
                type="date"
                value={formData.birthdate}
                onChange={(e) => setFormData({ ...formData, birthdate: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white focus:outline-none focus:border-white/60"
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Email *</label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="flex-1 px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                  placeholder="your@email.com"
                />
                <button
                  onClick={handleVerifyEmail}
                  className={`px-4 py-2 rounded-[16px] text-[12px] font-bold ${
                    verificationStatus.emailVerified
                      ? "bg-green-600 text-white"
                      : "bg-white/90 text-black"
                  }`}
                >
                  {verificationStatus.emailVerified ? "✓ Verified" : "Verify"}
                </button>
              </div>
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Province *</label>
              <select
                value={formData.province}
                onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white focus:outline-none focus:border-white/60"
              >
                {PHILIPPINES_PROVINCES.map((province) => (
                  <option key={province} value={province} className="text-black">
                    {province}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">City/Municipality *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="Enter city or municipality"
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Barangay *</label>
              <input
                type="text"
                value={formData.barangay}
                onChange={(e) => setFormData({ ...formData, barangay: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="Enter barangay"
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-3 font-['Inter']">Sex *</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sex"
                    value="male"
                    checked={formData.sex === "male"}
                    onChange={(e) => setFormData({ ...formData, sex: e.target.value as any })}
                    className="w-5 h-5"
                  />
                  <span className="text-[16px] text-white font-['Inter']">Male</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sex"
                    value="female"
                    checked={formData.sex === "female"}
                    onChange={(e) => setFormData({ ...formData, sex: e.target.value as any })}
                    className="w-5 h-5"
                  />
                  <span className="text-[16px] text-white font-['Inter']">Female</span>
                </label>
              </div>
            </div>
          </div>

          <button
            onClick={handleSignup}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-[16px] text-[18px] font-bold shadow-lg transition-all font-['Inter'] mb-4"
            style={{
              boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)",
            }}
          >
            Sign Up
          </button>

          <div className="text-center">
            <p className="text-[14px] text-white/90 font-['Inter']">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="font-bold text-white hover:underline"
              >
                Log In
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* OTP Verification Modal */}
      {showOTPModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] font-bold text-black font-['Inter']">Verify {otpType === "email" ? "Email" : "Phone"}</h2>
              <button onClick={() => setShowOTPModal(false)}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <p className="text-[14px] text-black/70 mb-4 font-['Inter']">
              We've sent a verification code to your {otpType === "email" ? "email" : "phone number"}
            </p>

            <div className="mb-6">
              <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">
                OTP Code
              </label>
              <input
                type="text"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black text-center text-[24px] tracking-widest"
                placeholder="000000"
                maxLength={6}
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowOTPModal(false)}
                className="flex-1 py-3 bg-gray-300 rounded-[15px] text-black text-[16px] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleVerifyOTP}
                className="flex-1 py-3 bg-[#238f0e] rounded-[15px] text-white text-[16px] font-bold"
              >
                Verify
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
