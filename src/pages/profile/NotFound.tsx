import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import Card from "@/components/Card";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Card>
      <div className="text-center">
        <h1 className="text-6xl font-bold text-blue-400 mb-2">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-300 mb-6">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <button
          onClick={() => navigate("/")}
          className="flex items-center justify-center w-full gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2 rounded-lg shadow-md transition-all cursor-pointer"
        >
          <Home size={18} />
          Go to Home
        </button>
      </div>
    </Card>
  );
};

export default NotFound;
