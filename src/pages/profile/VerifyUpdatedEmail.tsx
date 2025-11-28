import React, { useState, useRef } from "react";
import Card from "@/components/Card";
import Button from "@/components/actions/Button";
import { useUpdateProfile } from "@/hooks/profileHooks/useUpdateProfile";
import { useOTPInput } from "@/hooks/authHooks/useOTPInput";
import { toast } from "react-toastify";

const VerifyUpdatedEmail = () => {
  const { otp, inputsRef, handleChange, handleKeyDown } = useOTPInput(6);
  const { profileState, onSubmit } = useUpdateProfile("verifyEmail");

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join("");
    if (otpCode.length < 6) {
      toast.error("Please enter the full 6-digit code");
      return;
    }

    await onSubmit({ otp: otpCode } as any);
  };
  return (
    <Card>
      <form onSubmit={handleVerify}>
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Verify Your New Email
        </h2>

        <p className="text-center text-gray-300 text-sm mb-6">
          Enter the 6-digit code sent to your new email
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
              className="w-12 h-12 text-center text-lg font-bold rounded-lg border border-gray-500 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ))}
        </div>
        {profileState.verifyUserEmailError && (
          <p className="text-sm text-red-400 text-center mb-3">
            {profileState.updateUserEmailError}
          </p>
        )}
        <Button
          type="submit"
          text={profileState.verifyUserEmailLoading ? "Verifying..." : "Verify"}
          disabled={profileState.verifyUserEmailLoading}
        />
      </form>
    </Card>
  );
};

export default VerifyUpdatedEmail;
