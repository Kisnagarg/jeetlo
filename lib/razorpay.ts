import { RazorpayOrder, RazorpayPaymentVerification } from '../types';
import { isPaymentsEnabled } from './paymentConfig';

// For local development, use empty string to call same origin
// For production, use VITE_API_URL if set
// Vercel serverless functions are served from same origin
const BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '' : '');

/**
 * Create a Razorpay order for payment
 */
export const createRazorpayOrder = async (
  amount: number,
  taskId: string,
  email: string,
  goalText: string
): Promise<RazorpayOrder> => {
  if (!isPaymentsEnabled) {
    console.warn('Payment feature disabled');
    return { success: false, error: 'Payment feature disabled' };
  }

  try {
    const response = await fetch(`${BASE_URL}/api/razorpay/create-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amount * 100, // Convert rupees to paise
        taskId,
        email,
        goalText,
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to create order: ${response.statusText}`);
    }

    const orderData = await response.json();
    console.log('✅ Order created successfully:', orderData);
    console.log('📋 Order ID to use for checkout:', orderData.orderId);
    return orderData;
  } catch (error) {
    console.error('❌ Error creating Razorpay order:', error);
    throw error;
  }
};

/**
 * Verify Razorpay payment after successful checkout
 * This calls the backend to verify the payment via Razorpay API
 * Signature may be null from checkout handler (only in webhooks)
 */
export const verifyRazorpayPayment = async (
  razorpay_payment_id: string,
  razorpay_order_id: string,
  razorpay_signature: string | null,
  taskId: string,
  userId: string
): Promise<RazorpayPaymentVerification> => {
  if (!isPaymentsEnabled) {
    console.warn('Payment feature disabled');
    return { success: false, error: 'Payment feature disabled' };
  }

  try {
    console.log('🔄 Verifying payment with:', {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature: razorpay_signature ? '***' : 'null (will verify via API)',
      taskId,
      userId,
    });

    const response = await fetch(`${BASE_URL}/api/razorpay/verify-payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature,
        taskId,
        userId,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Payment verification failed: ${errorData.error || response.statusText}`);
    }

    const verificationData = await response.json();
    console.log('✅ Payment verified successfully:', verificationData);
    return verificationData;
  } catch (error) {
    console.error('❌ Error verifying payment:', error);
    throw error;
  }
};

/**
 * Load Razorpay checkout script dynamically
 */
export const loadRazorpayScript = async (): Promise<boolean> => {
  if (!isPaymentsEnabled) {
    console.warn('Payment feature disabled');
    return false;
  }

  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

/**
 * Open Razorpay Checkout
 */
export const openRazorpayCheckout = (
  options: {
    key: string;
    amount: number;
    currency: string;
    orderId: string;
    name: string;
    description: string;
    email: string;
    image?: string;
    prefill?: {
      email?: string;
    };
    theme?: {
      color?: string;
    };
  },
  onSuccess: (response: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string | null;
  }) => void,
  onError: (error: any) => void
) => {
  if (!isPaymentsEnabled) {
    console.warn('Payment feature disabled');
    onError(new Error('Payment feature disabled'));
    return;
  }

  const razorpayWindow = window as any;

  if (!razorpayWindow.Razorpay) {
    onError(new Error('Razorpay SDK not loaded'));
    return;
  }

  const razorpay = new razorpayWindow.Razorpay({
    ...options,
    handler(response: any) {
      // Handler is called when payment succeeds in Razorpay Checkout
      console.log('🎉 Razorpay checkout success handler called');
      console.log('📦 Raw Razorpay response:', response);
      
      if (!response.razorpay_payment_id) {
        console.error('❌ Missing razorpay_payment_id in Razorpay response');
        onError(new Error('Missing razorpay_payment_id in Razorpay response'));
        return;
      }

      // Note: Razorpay checkout handler does NOT include razorpay_signature in response
      // The signature is only returned by webhooks. Instead, we'll verify via Razorpay API.
      console.log('ℹ️ Note: Razorpay checkout response does not include signature. Will verify via API.');

      // Construct response object with order_id from options
      const completeResponse = {
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: options.orderId,
        razorpay_signature: response.razorpay_signature || null, // May be null from checkout
      };

      console.log('✅ Complete response object constructed:', completeResponse);
      onSuccess(completeResponse);
    },
    modal: {
      ondismiss: () => {
        console.log('⚠️ User dismissed payment window');
        onError(new Error('Payment window closed'));
      },
    },
    // Prevent redirect on mobile - use modal instead
    redirect: false,
  });

  console.log('🚀 Opening Razorpay Checkout with options:', {
    key: options.key ? '***' : 'MISSING',
    amount: options.amount,
    currency: options.currency,
    orderId: options.orderId,
    email: options.email,
  });
  console.log('📍 Order ID being sent to Razorpay:', options.orderId);
  razorpay.open();
};
