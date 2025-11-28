import type { FieldError } from "react-hook-form";

type InputProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  register: any;
  error?: FieldError;
  className?: string;
};

const Input = ({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
}: InputProps) => {
  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={name} className="mb-1 font-medium text-white">
        {label}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register}
        className={`px-3 py-2 border rounded-lg focus:outline-none focus:ring-2
            bg-transparent text-white placeholder-gray-300
            ${
              error
                ? "border-red-500 focus:ring-red-400"
                : "border-white/30 focus:ring-blue-400"
            }`}
      />
      {error && <p className="text-sm text-red-500 mt-1">{error.message}</p>}
    </div>
  );
};

export default Input;
