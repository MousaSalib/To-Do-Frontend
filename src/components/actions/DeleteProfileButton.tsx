import { useState } from "react";
import { LucideCircleX, Trash2 } from "lucide-react";
import DeleteAccountModal from "@/components/profile/DeleteAccountModal";
import Card from "@/components/Card";

const DeleteProfileButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-4 px-4 py-2 bg-red-600 text-white hover:bg-red-700  font-semibold rounded-lg shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
      >
        <Trash2 size={18} />
        Delete Account
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl">
          <Card className="relative w-[90%] max-w-md p-6">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-1 right-1 text-red-600 font-extrabold hover:text-red-700 cursor-pointer"
            >
              <LucideCircleX
                size={26}
                className="hover:scale-110 transition-transform"
              />
            </button>
            <DeleteAccountModal onClose={() => setOpen(false)} />
          </Card>
        </div>
      )}
    </>
  );
};

export default DeleteProfileButton;
