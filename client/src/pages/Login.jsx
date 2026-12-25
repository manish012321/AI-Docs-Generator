import { useState } from "react";
import Header from "../components/Header";
import { toast } from "react-toastify";
import api from "../api/axios.js";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../store/authStore.js";
import { Mail } from "lucide-react";
import { useGoogleLogin } from "@react-oauth/google";

const Login = () => {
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

  
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) return setError("Please enter your email");
    try {
      setLoading(true);
      setError("");
      await api.post("/auth/login", { email });
      setOtpSent(true);
      toast.success("We sent a code to your email!", { autoClose: 2000 });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return setError("Please enter the OTP");
    try {
      setLoading(true);
      setError("");
      const res = await api.post("/auth/verify-login-otp", { email, otp });
      login(res.data.User, res.data.token);
      toast.success("Welcome back!", { autoClose: 2000 });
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
            <h1 className="page-title">Welcome back</h1>
            <p className="mt-2 text-muted">Log in to keep writing.</p>
          </div>

          {!otpSent ? (
            // ── Step 1: Email form ──
            <form onSubmit={handleSendOtp} className="space-y-5">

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

          {/* Register link */}
          <p className="mt-4 text-center text-sm text-muted">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-brand hover:underline">
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;