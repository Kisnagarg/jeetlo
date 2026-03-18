import React, { useState } from 'react';
import { AlertCircle, Loader } from 'lucide-react';
import { UserGoal } from '../types';
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
  loadRazorpayScript,
  openRazorpayCheckout,
} from '../lib/razorpay';

interface PaymentButtonProps {
  goal: UserGoal;
  userId: string;
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentError: (error: string) => void;
  disabled?: boolean;
}

/**
 * PaymentButton component
 * Handles Razorpay payment flow for failed goals
 * Only shown when goal status is 'failed' and payment is needed
 */
const PaymentButton: React.FC<PaymentButtonProps> = ({
  goal,
  userId,
  onPaymentSuccess,
  onPaymentError,
  disabled = false,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePaymentClick = async () => {
    setError(null);
    setIsLoading(true);

    try {
      // Mark that payment is in progress (prevents redirect on mobile reload)
      sessionStorage.setItem('payment_in_progress', 'true');

      // Step 1: Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        sessionStorage.removeItem('payment_in_progress');
        throw new Error('Failed to load Razorpay. Please check your internet connection.');
      }

      // Step 2: Create order on backend
      const orderResponse = await createRazorpayOrder(
        goal.amount,
        goal.id,
        goal.email,
        goal.text
      );

      if (!orderResponse.success || !orderResponse.orderId) {
        sessionStorage.removeItem('payment_in_progress');
        throw new Error(orderResponse.error || 'Failed to create payment order');
      }

      // Step 3: Open Razorpay Checkout
      const amountInPaise = (Number(goal.amount) || 0) * 100;
      openRazorpayCheckout(
        {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount: amountInPaise, // in paise
          currency: 'INR',
          orderId: orderResponse.orderId,
          name: 'Go Do It',
          description: `Payment for: ${goal.text}`,
          email: goal.email,
          theme: {
            color: '#FF7F50',
          },
          prefill: {
            email: goal.email,
          },
        },
        async (response) => {
          // Step 4: Verify payment on backend
          try {
            const verification = await verifyRazorpayPayment(
              response.razorpay_payment_id,
              response.razorpay_order_id,
              response.razorpay_signature,
              goal.id,
              userId
            );

            if (!verification.success) {
              throw new Error(verification.error || 'Payment verification failed');
            }

            // Clear payment flag before calling success handler
            sessionStorage.removeItem('payment_in_progress');
            onPaymentSuccess(verification.paymentId || '');
          } catch (verifyError: any) {
            sessionStorage.removeItem('payment_in_progress');
            const errorMessage =
              verifyError instanceof Error
                ? verifyError.message
                : 'Payment verification failed';
            onPaymentError(errorMessage);
            setError(errorMessage);
          } finally {
            setIsLoading(false);
          }
        },
        (error: any) => {
          sessionStorage.removeItem('payment_in_progress');
          const errorMessage =
            error instanceof Error ? error.message : 'Payment failed or cancelled';
          onPaymentError(errorMessage);
          setError(errorMessage);
          setIsLoading(false);
        }
      );
    } catch (err: any) {
      sessionStorage.removeItem('payment_in_progress');
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      onPaymentError(errorMessage);
      setError(errorMessage);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={handlePaymentClick}
        disabled={disabled || isLoading}
        className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-bungee text-lg py-4 px-6 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] disabled:shadow-none active:shadow-none active:translate-x-1 active:translate-y-1 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader size={20} className="animate-spin" />
            Processing...
          </>
        ) : (
          <>
            💰 PAY NOW (₹{Number(goal.amount) || 0})
          </>
        )}
      </button>

      {error && (
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-3 flex gap-2">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700 font-medium">{error}</p>
        </div>
      )}
    </div>
  );
};

export default PaymentButton;
