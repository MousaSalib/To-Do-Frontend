import Card from "@/components/Card";
import Input from "@/components/Input";
import { useResetPassword } from "@/hooks/authHooks/useResetPassword";
import { Eye, EyeOff, Loader2 } from "lucide-react";

const ResetPassword = () => {
  const {
    register,
    resetPasswordLoading,
    handleSubmit,
    onSubmit,
    showNewPassword,
    setShowNewPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    errors,
  } = useResetPassword();
  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Reset Password
        </h2>
        <div className="relative">
          <Input
            label="New Password"
            name="newPassword"
            placeholder="Enter your new password"
            type={showNewPassword ? "text" : "password"}
            register={register("newPassword", {
              required: "New password is required",
            })}
            error={errors.newPassword}
          />
          <button
            type="button"
            onClick={() => setShowNewPassword((prev) => !prev)}
            className="absolute right-3 top-10 text-gray-400 hover:text-black cursor-pointer"
          >
            {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <div className="relative">
          <Input
            label="Confirm Password"
            name="confirmPassword"
            placeholder="Confirm password"
            type={showConfirmPassword ? "text" : "password"}
            register={register("confirmPassword", {
              required: "Confirm password is required",
            })}
            error={errors.confirmPassword}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            className="absolute right-3 top-10 text-gray-400 hover:text-black cursor-pointer"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <button
          type="submit"
          disabled={resetPasswordLoading}
          className="w-full mt-4 px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {resetPasswordLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} strokeWidth={3} />
              <span>Resetting...</span>
            </>
          ) : (
            "Reset"
          )}
        </button>
      </form>
    </Card>
  );
};

export default ResetPassword;
