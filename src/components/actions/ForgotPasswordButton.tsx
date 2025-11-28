import { Link } from "react-router-dom";

const ForgotPasswordButton = () => {
  return (
    <div className="mt-4 text-center">
      <Link
        to="/forgot-password"
        className="text-blue-300 hover:text-blue-400 text-sm font-medium transition"
      >
        Forgot your password?
      </Link>
    </div>
  );
};

export default ForgotPasswordButton;
