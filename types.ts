
export type Step = 'LANDING' | 'GOAL' | 'DEADLINE' | 'STAKES' | 'IDENTITY' | 'PAYMENT' | 'SUCCESS' | 'DASHBOARD';

export type GoalStatus = 'open' | 'completed' | 'failed' | 'failed_paid';

export interface UserGoal {
  id: string;
  text: string;
  deadline: string;
  amount: number;
  email: string;
  avatar: string;
  status: GoalStatus;
  createdAt: number;
  userId?: string; // Firebase Auth UID
  paidAt?: number; // Timestamp when payment was made
}

export interface Payment {
  id: string;
  userId: string;
  taskId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  amount: number;
  status: 'pending' | 'completed' | 'captured' | 'failed';
  createdAt: number;
  verifiedAt?: number;
  capturedAt?: number;
  failureReason?: string;
}

export interface RazorpayOrder {
  success: boolean;
  orderId?: string;
  amount?: number;
  currency?: string;
  error?: string;
}

export interface RazorpayPaymentVerification {
  success: boolean;
  message?: string;
  paymentId?: string;
  error?: string;
}

export interface PresetGoal {
  id: string;
  title: string;
  emoji: string;
  color: string;
  textColor: string;
  image: string;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  avatar?: string;
  createdAt: number;
}
