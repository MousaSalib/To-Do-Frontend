import { useResendOtp } from "@/hooks/authHooks/useResendOTP";

interface ResendOtpButtonProps {
  email: string;
}

const ResendOTPButton = ({ email }: ResendOtpButtonProps) => {
  const { timer, handleResend } = useResendOtp(email);

  return (
    <button
      type="button"
      onClick={handleResend}
      disabled={timer > 0}
      className={`mt-4 text-sm font-medium transition ${
        timer > 0
          ? "text-gray-400 cursor-not-allowed"
          : "text-blue-400 hover:text-blue-500"
      }`}
    >
      {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
    </button>
  );
};

export default ResendOTPButton;
