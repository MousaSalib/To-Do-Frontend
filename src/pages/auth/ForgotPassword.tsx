import Card from "@/components/Card";
import Input from "@/components/Input";
import { useForgotPassword } from "@/hooks/authHooks/useForgotPassword";
import { Loader2 } from "lucide-react";

const ForgotPassword = () => {
  const { register, forgotPasswordLoading, onSubmit, handleSubmit } =
    useForgotPassword();
  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Forgot Password
        </h2>{" "}
        <Input
          label="Email"
          name="email"
          placeholder="Enter your email"
          register={register("email", { required: "Email is required" })}
        />
        <button
          type="submit"
          disabled={forgotPasswordLoading}
          className="w-full mt-4 px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {forgotPasswordLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} strokeWidth={3} />
              <span>Sending...</span>
            </>
          ) : (
            "Send Reset Link"
          )}
        </button>
      </form>
    </Card>
  );
};

export default ForgotPassword;
