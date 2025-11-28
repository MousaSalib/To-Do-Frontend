import Input from "@/components/Input";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

type RenderProfileFieldsProps = {
  type: "name" | "email" | "password" | "profileImage";
  register: any;
  errors: any;
};

const RenderProfileFields = ({
  type,
  register,
  errors,
}: RenderProfileFieldsProps) => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  switch (type) {
    case "name":
      return (
        <Input
          label="New Name"
          name="name"
          placeholder="Enter your new name"
          register={register("name" as const)}
          error={errors.name}
        />
      );

    case "email":
      return (
        <Input
          label="New Email"
          name="email"
          placeholder="Enter your new email"
          register={register("email" as const)}
          error={errors.email}
        />
      );

    case "password":
      return (
        <>
          <div className="relative">
            <Input
              label="Current Password"
              name="currentPassword"
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Enter your current password"
              register={register("oldPassword" as const)}
              error={errors.currentPassword}
            />
            <button
              type="button"
              className="absolute right-3 top-10 text-gray-400 hover:text-white cursor-pointer"
              onClick={() => setShowCurrentPassword((prev) => !prev)}
            >
              {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="relative mt-4">
            <Input
              label="New Password"
              name="newPassword"
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter your new password"
              register={register("newPassword" as const)}
              error={errors.newPassword}
            />
            <button
              type="button"
              className="absolute right-3 top-10 text-gray-400 hover:text-white cursor-pointer"
              onClick={() => setShowNewPassword((prev) => !prev)}
            >
              {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="relative mt-4">
            <Input
              label="Confirm New Password"
              name="confirmNewPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your new password"
              register={register("confirmPassword" as const)}
              error={errors.confirmNewPassword}
            />
            <button
              type="button"
              className="absolute right-3 top-10 text-gray-400 hover:text-white cursor-pointer"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </>
      );

    case "profileImage":
      return (
        <div>
          <label className="block text-white mb-2">Choose Profile Image</label>
          <input
            type="file"
            accept="image/*"
            {...register("profileImage")}
            className="block w-full text-white bg-gray-800 border border-gray-600 rounded-lg p-2 cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />
          {errors.profileImage && (
            <p className="text-red-400 text-sm mt-1">
              {errors.profileImage.message}
            </p>
          )}
        </div>
      );

    default:
      return null;
  }
};

export default RenderProfileFields;
