import { useState } from "react";
import { useNavigate } from "react-router";
import { Sprout, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { apiFetch, setAuthToken } from "../lib/api";

export function Login() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });

  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");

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

  const mapUser = (item: any) => ({
    id: String(item.id ?? item._id),
    fullName: item.fullName,
    username: item.username,
    email: item.email,
    mobileNumber: item.mobileNumber,
    birthdate: item.birthdate,
    sex: item.sex,
    province: item.province,
    city: item.city,
    barangay: item.barangay,
    hectares: item.hectares,
    region: item.region,
    joinDate: item.joinDate ?? new Date().toISOString(),
  });

  const handleLoginClick = () => {
    setShowLoginModal(true);
  };

  const handleLogin = async () => {
    if (!loginForm.username || !loginForm.password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const loginRes = await apiFetch("/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          grant_type: "password",
          username: loginForm.username,
          password: loginForm.password,
        }).toString(),
      });
      const loginPayload = await parseApiPayload(loginRes);
      if (!loginRes.ok) {
        const detail = extractErrorMessage(loginPayload, "Login failed");
        throw new Error(detail);
      }

      const loginData = loginPayload?.data ?? loginPayload;
      const accessToken = loginData?.access_token || loginData?.token;
      if (accessToken) {
        setAuthToken(accessToken);
      }

      const profileRes = await apiFetch("/users/me");
      const profilePayload = await parseApiPayload(profileRes);
      if (!profileRes.ok) {
        const detail = extractErrorMessage(profilePayload, "Failed to load profile");
        throw new Error(detail);
      }
      setUser(mapUser(profilePayload?.data ?? profilePayload));

      navigate("/");
    } catch (error: any) {
      alert(error?.message || "Unable to sign in. Please try again.");
    }
  };

  const handleForgotPassword = async () => {
    if (!forgotPasswordEmail) {
      alert("Please enter your email or phone number");
      return;
    }

    try {
      const response = await apiFetch("/otp/request", {
        method: "POST",
        body: JSON.stringify({
          value: forgotPasswordEmail,
          email: forgotPasswordEmail,
          mobileNumber: forgotPasswordEmail,
          phone: forgotPasswordEmail,
          phoneNumber: forgotPasswordEmail,
        }),
      });
      const payload = await parseApiPayload(response);
      if (!response.ok) {
        const detail = extractErrorMessage(payload, "Failed to send OTP");
        throw new Error(detail);
      }
      setShowForgotPassword(false);
      setShowOTPModal(true);
    } catch (error: any) {
      alert(error?.message || "Failed to send OTP");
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
          value: forgotPasswordEmail,
          otp: otpCode,
          code: otpCode,
          email: forgotPasswordEmail,
          mobileNumber: forgotPasswordEmail,
          phone: forgotPasswordEmail,
          phoneNumber: forgotPasswordEmail,
        }),
      });
      const payload = await parseApiPayload(response);
      if (!response.ok) {
        const detail = extractErrorMessage(payload, "OTP verification failed");
        throw new Error(detail);
      }
      alert("OTP verified! Please check your email for password reset link.");
      setShowOTPModal(false);
      setOtpCode("");
    } catch (error: any) {
      alert(error?.message || "OTP verification failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-hidden flex items-center justify-center">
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
            FarmTrack
          </h1>

          <button
            onClick={handleLoginClick}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-[16px] text-[18px] font-bold shadow-lg transition-all mb-4 font-['Inter']"
            style={{
              boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)",
            }}
          >
            Sign In
          </button>

          <button
            onClick={() => setShowForgotPassword(true)}
            className="w-full text-[14px] text-white/90 hover:text-white mb-4"
          >
            Forgot Password?
          </button>

          <div className="mt-6 text-center">
            <p className="text-[14px] text-white/90 font-['Inter']">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="font-bold text-white hover:underline"
              >
                CREATE ACCOUNT
              </button>
            </p>
          </div>
        </div>
      </div>

      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] font-bold text-black font-['Inter']">Sign In</h2>
              <button onClick={() => setShowLoginModal(false)}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">
                  Username
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  placeholder="your username"
                />
              </div>

              <div>
                <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">
                  Password
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-[#238f0e] rounded-[15px] py-4 text-white text-[18px] font-bold shadow-lg"
            >
              Sign In
            </button>
          </div>
        </div>
      )}

      {showForgotPassword && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] font-bold text-black font-['Inter']">Forgot Password</h2>
              <button onClick={() => setShowForgotPassword(false)}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <p className="text-[14px] text-black/70 mb-4 font-['Inter']">
              Enter your email or phone number to receive an OTP code.
            </p>

            <div className="mb-6">
              <label className="text-[14px] font-medium text-black block mb-2 font-['Inter']">
                Email or Phone Number
              </label>
              <input
                type="text"
                value={forgotPasswordEmail}
                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-black/20 rounded-[15px] text-black"
                placeholder="your@email.com or +63 912 345 6789"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowForgotPassword(false)}
                className="flex-1 py-3 bg-gray-300 rounded-[15px] text-black text-[16px] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleForgotPassword}
                className="flex-1 py-3 bg-[#238f0e] rounded-[15px] text-white text-[16px] font-bold"
              >
                Send OTP
              </button>
            </div>
          </div>
        </div>
      )}

      {showOTPModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 flex items-center justify-center p-6">
          <div className="backdrop-blur-[30px] bg-white/95 rounded-[24px] p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[24px] font-bold text-black font-['Inter']">Enter OTP</h2>
              <button onClick={() => setShowOTPModal(false)}>
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <p className="text-[14px] text-black/70 mb-4 font-['Inter']">
              We've sent a verification code to {forgotPasswordEmail}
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
