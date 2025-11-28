import { useEffect } from "react";
import Card from "@/components/Card";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { verifyAccount } from "@/features/auth/thunks/verifyAccountThunk";
import type { AppDispatch, RootState } from "@/app/store";
import { toast } from "react-toastify";
import ResendOTPButton from "@/components/actions/ResendOTPButton";
import { useOTPInput } from "@/hooks/authHooks/useOTPInput";
import { resetVerifyState } from "@/features/auth/authSlice";

const VerifyAccount = () => {
  const { otp, inputsRef, handleChange, handleKeyDown } = useOTPInput(6);

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const emailFromState = location.state?.email;
  const emailFromStorage = localStorage.getItem("verifyEmail");
  const email = emailFromState || emailFromStorage;

  const { verifyLoading, verifyError, verifySuccess } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    if (!email) navigate("/sign-up");
  }, [email, navigate]);

  useEffect(() => {
    if (verifySuccess) {
      toast.success("Account verified successfully");
      localStorage.removeItem("verifyEmail");
      navigate("/login");
    }
  }, [verifySuccess, navigate]);

  useEffect(() => {
    if (verifyError) {
      toast.error(verifyError);
    }
  }, [verifyError]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const otpCode = otp.join("");
    if (otpCode.length < 6) {
      toast.error("Please enter the full 6-digit code");
      return;
    }
    dispatch(resetVerifyState());
    dispatch(verifyAccount({ email, otp: otpCode }));
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Verify Your Account
        </h2>

        <p className="text-center text-gray-300 text-sm mb-6">
          Enter the 6-digit code sent to your email
        </p>

        <div className="flex justify-between gap-2 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 text-center text-lg font-bold rounded-lg border border-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ))}
        </div>
        <button
          type="submit"
          disabled={verifyLoading}
          className="w-full px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50"
        >
          {verifyLoading ? "Verifying..." : "Verify Account"}
        </button>
      </form>

      <ResendOTPButton email={email} />
    </Card>
  );
};

export default VerifyAccount;
