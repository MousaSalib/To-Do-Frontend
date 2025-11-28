import Card from "@/components/Card";
import ForgotPasswordButton from "@/components/actions/ForgotPasswordButton";
import Input from "@/components/Input";
import { useLogin } from "@/hooks/authHooks/useLogin";
import { Eye, EyeOff, Loader2 } from "lucide-react";
const Login = () => {
  const {
    register,
    handleSubmit,
    showPassword,
    setShowPassword,
    errors,
    loginLoading,
    onSubmit,
  } = useLogin();

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Login
        </h2>

        <Input
          label="Email"
          name="email"
          placeholder="Enter your email"
          register={register("email", { required: "Email is required" })}
          error={errors.email}
        />
        <div className="relative">
          <Input
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            register={register("password", {
              required: "Password is required",
            })}
            error={errors.password}
          />
          <button
            type="button"
            className="absolute right-3 top-10 text-gray-400 hover:text-black cursor-pointer"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <button
          type="submit"
          disabled={loginLoading}
          className="w-full mt-4 px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {loginLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} strokeWidth={3} />
              <span>Login...</span>
            </>
          ) : (
            "Login"
          )}
        </button>
        <ForgotPasswordButton />
      </form>
    </Card>
  );
};

export default Login;
