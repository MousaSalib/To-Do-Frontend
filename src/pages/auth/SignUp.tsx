import { useState } from "react";
import Input from "@/components/Input";
import Card from "@/components/Card";
import { Eye, EyeOff, Loader2, Upload, Camera } from "lucide-react";
import { useSignUp } from "@/hooks/authHooks/useSignUp";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    errors,
    signUpLoading,
    showPassword,
    setShowPassword,
    onSubmit,
    setValue,
  } = useSignUp();

  const [preview, setPreview] = useState<string | null>(null);

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Create Account
        </h2>

        <div className="mb-6 flex flex-col items-center">
          <div className="relative">
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="w-28 h-28 object-cover rounded-full border-2 border-gray-300 shadow-md"
              />
            ) : (
              <div className="w-28 h-28 flex items-center justify-center rounded-full bg-gray-200/30 border-2 border-dashed border-gray-400 text-gray-400">
                <Upload size={28} />
              </div>
            )}

            <input
              type="file"
              id="profileImage"
              accept="image/*"
              {...register("profileImage", {
                onChange: (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setPreview(URL.createObjectURL(file));
                    setValue("profileImage", file);
                  }
                },
              })}
              className="hidden"
            />

            <label
              htmlFor="profileImage"
              className="absolute -bottom-2 right-0 bg-blue-500 p-2 rounded-full shadow cursor-pointer hover:bg-blue-600 transition"
            >
              <Camera className="text-white" size={16} />
            </label>
          </div>
        </div>

        <Input
          label="Name"
          name="name"
          placeholder="Enter your name"
          register={register("name", { required: "Name is required" })}
          error={errors.name}
        />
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
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-10 text-gray-400 hover:text-black cursor-pointer"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <button
          type="submit"
          disabled={signUpLoading}
          className="w-full mt-4 px-4 py-2 bg-blue-500/80 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-400 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {signUpLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} strokeWidth={3} />
              <span>Signing up...</span>
            </>
          ) : (
            "Sign Up"
          )}
        </button>
      </form>
    </Card>
  );
};

export default SignUp;
