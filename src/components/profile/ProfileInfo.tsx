import ChangePasswordButton from "@/components/actions/ChangePasswordButton";
import DeleteProfileButton from "@/components/actions/DeleteProfileButton";
import IconButton from "@/components/actions/IconButton";
import Card from "@/components/Card";
import EditProfileModal from "@/components/profile/EditProfileModal";
import NoProfile from "@/components/profile/NoProfile";
import { selectUserProfile } from "@/features/userProfile/userProfileSlice";
import { Edit2, LucideCircleX } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

const ProfileInfo = () => {
  const { profile } = useSelector(selectUserProfile);
  const [editType, setEditType] = useState<
    "name" | "email" | "password" | "profileImage" | null
  >(null);

  if (!profile) return <NoProfile />;

  return (
    <>
      <div className="flex flex-col items-center mb-6">
        <div className="relative">
          <img
            src={profile.profileImage}
            alt={profile.name}
            className="w-28 h-28 rounded-full border-4 border-yellow-500 object-cover shadow-md"
          />
          <IconButton
            onClick={() => setEditType("profileImage")}
            size="sm"
            className="absolute bottom-0 right-0 cursor-pointer"
          >
            <Edit2 size={20} />
          </IconButton>
        </div>

        <h2 className="flex items-center justify-center gap-2 text-2xl font-bold mt-3 text-white">
          {profile.name}
          <IconButton
            onClick={() => setEditType("name")}
            size="sm"
            color="blue"
            className="cursor-pointer"
          >
            <Edit2 size={20} />
          </IconButton>
        </h2>
        <p className="flex items-center justify-center gap-2 font-bold text-white">
          {profile.email}
          <IconButton
            onClick={() => setEditType("email")}
            size="sm"
            color="blue"
            className="cursor-pointer"
          >
            <Edit2 size={20} />
          </IconButton>
        </p>
      </div>
      <div className="space-y-3 font-medium">
        <div className="flex justify-between border-b border-gray-700 pb-2">
          <span className="text-gray-100">Role:</span>
          <span className="font-medium capitalize text-yellow-400">
            {profile.role}
          </span>
        </div>

        <div className="flex justify-between border-b border-gray-700 pb-2">
          <span className="text-gray-100">Verified:</span>
          <span
            className={`font-medium ${
              profile.isVerified ? "text-green-400" : "text-red-400"
            }`}
          >
            {profile.isVerified ? "Yes" : "No"}
          </span>
        </div>

        <div className="flex justify-between border-b border-gray-700 pb-2">
          <span className="text-gray-100">Created At:</span>
          <span className="font-medium text-yellow-400">
            {new Date(profile.createdAt).toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between border-b border-gray-700 pb-2">
          <span className="text-gray-100">Last Updated:</span>
          <span className="font-medium text-yellow-400">
            {new Date(profile.updatedAt).toLocaleString()}
          </span>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <ChangePasswordButton onClick={() => setEditType("password")} />
        <DeleteProfileButton />
      </div>
      {editType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl">
          <Card className="relative w-[90%] max-w-md p-6">
            <button
              onClick={() => setEditType(null)}
              className="absolute top-1 right-1 text-red-600 font-extrabold hover:text-red-700 cursor-pointer"
            >
              <LucideCircleX
                size={26}
                className="hover:scale-110 transition-transform"
              />
            </button>
            <EditProfileModal
              type={editType}
              onClose={() => setEditType(null)}
            />
          </Card>
        </div>
      )}
    </>
  );
};

export default ProfileInfo;
