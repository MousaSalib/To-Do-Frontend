export interface User {
  id: string;
  name: string;
  email: string;
  profileImage?: string;
  isVerified: boolean;
  role: "user" | "admin";
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  signUpLoading: boolean;
  signUpError: string | null;
  signUpSuccess: boolean;
  verifyLoading: boolean;
  verifyError: string | null;
  verifySuccess: boolean;
  resendLoading: boolean;
  resendError: string | null;
  resendSuccess: boolean;
  loginLoading: boolean;
  loginError: string | null;
  loginSuccess: boolean;
  forgotPasswordLoading: boolean;
  forgotPasswordError: string | null;
  forgotPasswordSuccess: boolean;
  resetPasswordLoading: boolean;
  resetPasswordError: string | null;
  resetPasswordSuccess: boolean;
}

export interface Task {
  _id: string;
  user: string;
  title: string;
  description?: string;
  completed: boolean;
  startDate?: string;
  endDate?: string;
  durationInDays?: number;
  durationInHours?: number;
  durationInMinutes?: number;
  createdAt: string;
  updatedAt: string;
}
