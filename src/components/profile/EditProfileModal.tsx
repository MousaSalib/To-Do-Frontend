import Button from "@/components/actions/Button";
import Card from "@/components/Card";
import RenderProfileFields from "@/components/profile/RenderProfileFields";
import { useUpdateProfile } from "@/hooks/profileHooks/useUpdateProfile";

type EditProfileModalProps = {
  type: "name" | "email" | "password" | "profileImage";
  onClose: () => void;
};
const EditProfileModal = ({ type, onClose }: EditProfileModalProps) => {
  const { register, handleSubmit, onSubmit, errors, profileState } =
    useUpdateProfile(type);

  const handleFormSubmit = async (data: any) => {
    const { success } = await onSubmit(data);
    if (success) onClose();
  };

  const getLoadingState = () => {
    switch (type) {
      case "name":
        return profileState.updateUserNameLoading;
      case "email":
        return profileState.updateUserEmailLoading;
      case "password":
        return profileState.updatePasswordLoading;
      case "profileImage":
        return profileState.updateUserProfileImageLoading;
      default:
        return false;
    }
  };

  return (
    <Card>
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        encType="multipart/form-data"
      >
        <RenderProfileFields type={type} register={register} errors={errors} />
        <Button
          type="submit"
          loading={getLoadingState()}
          text={
            type === "profileImage"
              ? "Upload Image"
              : `Update ${type.charAt(0).toUpperCase() + type.slice(1)}`
          }
          loadingText="Updating..."
        />
      </form>
    </Card>
  );
};

export default EditProfileModal;
