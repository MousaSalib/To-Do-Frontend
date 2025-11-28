import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/app/store";
import { resendOTP } from "@/features/auth/thunks/resentOTPThunk";

export const useResendOtp = (email: string, cooldown: number = 30) => {
  const [timer, setTimer] = useState(0);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    if (timer === 0 && email) {
      dispatch(resendOTP({ email }));
      setTimer(cooldown);
    }
  };

  return { timer, handleResend };
};
