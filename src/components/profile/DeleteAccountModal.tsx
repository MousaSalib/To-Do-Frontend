import { Eye, EyeOff } from "lucide-react";
import Input from "@/components/Input";
import Button from "@/components/actions/Button";
import Card from "@/components/Card";
import { useDeleteAccount } from "@/hooks/profileHooks/useDeleteAccount";

const DeleteAccountModal = ({ onClose }: { onClose: () => void }) => {
  const {
    password,
    setPassword,
    confirmText,
    setConfirmText,
    showPassword,
    setShowPassword,
    handleDeleteAccount,
    deleteUserAccountLoading,
  } = useDeleteAccount();

  return (
    <Card>
      <form onSubmit={(e) => e.preventDefault()}>
        <h3 className="text-lg font-semibold text-red-400 mb-3">
          Confirm Account Deletion
        </h3>

        <p className="text-sm text-gray-300 mb-4">
          This action is{" "}
          <span className="text-red-500 font-semibold">permanent</span>. Please
          enter your password and type{" "}
          <span className="font-semibold text-yellow-400">
            delete my account
          </span>{" "}
          below to confirm.
        </p>

        <div className="space-y-4 mb-5">
          <div className="relative">
            <Input
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              register={{
                value: password,
                onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                  setPassword(e.target.value),
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-10 text-gray-400 hover:text-white cursor-pointer"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <Input
            label="Confirmation Text"
            name="confirmText"
            placeholder='Type "delete my account" to confirm'
            register={{
              value: confirmText,
              onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                setConfirmText(e.target.value),
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button
            type="button"
            text="Cancel"
            onClick={onClose}
            className="bg-gray-600 hover:bg-gray-700"
          />
          <Button
            type="button"
            text="Confirm"
            loading={deleteUserAccountLoading}
            loadingText="Deleting..."
            onClick={handleDeleteAccount}
            className="bg-red-600 hover:bg-red-700"
          />
        </div>
      </form>
    </Card>
  );
};

export default DeleteAccountModal;
