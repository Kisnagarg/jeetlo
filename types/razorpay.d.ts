// Type definitions for window.Razorpay

declare global {
  interface Window {
    Razorpay: RazorpayConstructor;
  }
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  orderId?: string;
  name?: string;
  description?: string;
  image?: string;
  email?: string;
  contact?: string;
  prefill?: {
    email?: string;
    contact?: string;
    name?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  method?: {
    emandate?: boolean;
    netbanking?: boolean;
    card?: boolean;
    wallet?: boolean;
    vpa?: boolean;
  };
  recurring?: boolean;
  description_handler?: (handler: any) => void;
  handler?: (response: RazorpayPaymentResponse) => void;
  modal?: {
    ondismiss?: () => void;
    confirm_close?: boolean;
    escape?: boolean;
    backdrop?: boolean;
  };
  redirect?: boolean;
  callback_url?: string;
  error?: (error: any) => void;
}

interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayConstructor {
  new (options: RazorpayCheckoutOptions): Razorpay;
}

interface Razorpay {
  open(): void;
  close(): void;
}

export {};
