import { type ReactNode, type ReactElement, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const VerifyGuard = ({
  children,
}: {
  children: ReactNode;
}): ReactElement | null => {
  const verifyEmail = localStorage.getItem("verifyEmail");
  const navigate = useNavigate();

  useEffect(() => {
    if (!verifyEmail) {
      navigate("/login", { replace: true });
    }
  }, [verifyEmail, navigate]);

  if (!verifyEmail) return null;
  return <>{children}</>;
};

export const LoginGuard = ({
  children,
}: {
  children: ReactNode;
}): ReactElement | null => {
  const verifyEmail = localStorage.getItem("verifyEmail");
  const navigate = useNavigate();

  useEffect(() => {
    if (verifyEmail) {
      navigate("/verify-account", { replace: true });
    }
  }, [verifyEmail, navigate]);

  if (verifyEmail) return null;
  return <>{children}</>;
};
