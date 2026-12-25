import { useState } from "react";
import Header from "../components/Header";
import { toast } from "react-toastify";
import api from "../api/axios.js";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../store/authStore.js";
import { User, Mail } from "lucide-react";
import { useGoogleLogin } from "@react-oauth/google";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuthStore();

  const googleLogin = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        const res = await api.post("/auth/google-login", {
          accessToken: response.access_token,
        });
        login(res.data.User, res.data.token);
        toast.success("Welcome!", { autoClose: 2000 });
        navigate("/dashboard");
      } catch (err) {
        setError(err.response?.data?.message || "Google login failed");
      }
    },
    onError: () => setError("Google login failed"),
  });

  // Step 1 — send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!name || !email) return setError("Please fill all fields");
    try {
      setLoading(true);
      setError("");
      await api.post("/auth/register", { name, email });
      setOtpSent(true);
      toast.success("We sent a code to your email!", { autoClose: 2000 });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Step 2 — verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return setError("Please enter the OTP");
    try {
      setLoading(true);
      setError("");
      const res = await api.post("/auth/verify-otp", { name, email, otp });
      login(res.data.User, res.data.token);
      toast.success("Registered Successfully!", { autoClose: 2000 });
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <div className="flex items-center justify-center px-4 py-14">
        <div className="panel w-full max-w-md p-7 shadow-sheet sm:p-9">
          <div className="mb-8">
            <h1 className="page-title">Create your account</h1>
            <p className="mt-2 text-muted">Free to start. No password needed.</p>
          </div>

          {!otpSent ? (
            // ── Step 1: Name + Email form ──
            <form onSubmit={handleSendOtp} className="space-y-5">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="field !pl-11"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="field !pl-11"
                  />
                </div>
              </div>

              {/* Google */}
              <button
                onClick={() => googleLogin()}
                type="button"
                className="btn btn-secondary btn-lg w-full"
              >
                <img src="/google-icon-logo-svgrepo-com.svg" alt="Google" className="w-5 h-5" />
                <span>Continue with Google</span>
              </button>

              {/* Error */}
              {error && (
                <div className="rounded-lg border border-danger px-4 py-3 text-sm text-danger">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-lg w-full"
              >
                {loading ? "Sending code..." : "Email me a code"}
              </button>
            </form>
          ) : (
            // ── Step 2: OTP form ──
            <form onSubmit={handleVerifyOtp} className="space-y-5">

              <p className="mt-4 text-center text-sm text-muted">
                OTP sent to <span className="font-semibold text-ink">{email}</span>. Check your inbox.
              </p>

              {/* OTP Input */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  6-digit code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="000000"
                  maxLength={6}
                  className="field text-center !text-xl tracking-widest"
                />
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-lg border border-danger px-4 py-3 text-sm text-danger">
                  {error}
                </div>
              )}

              {/* Verify */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-lg w-full"
              >
                {loading ? "Verifying..." : "Verify code"}
              </button>

              {/* Back */}
              <button
                type="button"
                onClick={() => { setOtpSent(false); setOtp(""); setError(""); }}
                className="btn btn-quiet w-full"
              >
                Use a different email
              </button>
            </form>
          )}

          {/* Login link */}
          <p className="mt-4 text-center text-sm text-muted">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand hover:underline">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;