import Card from "@/components/Card";
import { UserX } from "lucide-react";

const NoProfile = () => {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <UserX size={64} className="text-gray-500 mb-4" />
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center text-white">
            No profile data found.
          </h2>
          <p className="text-gray-400 text-sm text-center">
            We couldn't find your profile information.
          </p>
        </div>
      </div>
    </Card>
  );
};

export default NoProfile;
