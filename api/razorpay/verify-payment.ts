import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';
import admin from 'firebase-admin';
import { adminDb } from '../lib/firebaseAdmin.js';

interface VerifyPaymentRequest {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string | null;
  taskId: string;
  userId: string;
}

interface VerifyPaymentResponse {
  success: boolean;
  message?: string;
  paymentId?: string;
  error?: string;
}

/**
 * Verifies the Razorpay payment signature
 * Never trust frontend payment confirmation - always verify server-side
 */
export default async (
  req: VercelRequest,
  res: VercelResponse
) => {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed',
    });
  }

  try {
    const body = req.body;
    
    // Validate all required fields exist
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, taskId, userId } = body;

    if (!razorpay_payment_id) {
      console.error('Missing razorpay_payment_id');
      return res.status(400).json({
        success: false,
        error: 'Missing razorpay_payment_id',
      });
    }
    if (!razorpay_order_id) {
      console.error('Missing razorpay_order_id');
      return res.status(400).json({
        success: false,
        error: 'Missing razorpay_order_id',
      });
    }
    if (!razorpay_signature) {
      console.log('ℹ️ Razorpay signature is null - verifying payment via Razorpay API');
      
      // If signature is null (from checkout handler), verify via Razorpay API
      try {
        const auth = Buffer.from(
          `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
        ).toString('base64');
        
        const paymentResponse = await fetch(
          `https://api.razorpay.com/v1/payments/${razorpay_payment_id}`,
          {
            headers: {
              Authorization: `Basic ${auth}`,
            },
          }
        );

        if (!paymentResponse.ok) {
          console.error(`Failed to fetch payment from Razorpay API: ${paymentResponse.statusText}`);
          return res.status(400).json({
            success: false,
            error: 'Failed to verify payment - API call failed',
          });
        }

        const paymentData = await paymentResponse.json();
        
        // Log the payment details for debugging
        console.log('Payment status:', paymentData.status);
        console.log('Payment order_id from Razorpay:', paymentData.order_id);
        console.log('Expected order_id from frontend:', razorpay_order_id);
        
        // Verify payment is either authorized or captured (both are successful)
        if (paymentData.status !== 'captured' && paymentData.status !== 'authorized') {
          console.error(`Payment status is ${paymentData.status}, not authorized or captured`);
          return res.status(400).json({
            success: false,
            error: `Payment verification failed - payment status is ${paymentData.status}`,
          });
        }

        // Verify order_id matches (if Razorpay API returns it)
        // Note: Sometimes Razorpay API may not return order_id, so we trust frontend's order_id if payment is authorized/captured
        if (paymentData.order_id && paymentData.order_id !== razorpay_order_id) {
          console.error(`Order ID mismatch: ${paymentData.order_id} !== ${razorpay_order_id}`);
          return res.status(400).json({
            success: false,
            error: 'Payment verification failed - order ID mismatch',
          });
        }
        
        if (!paymentData.order_id) {
          console.log('ℹ️ Razorpay API did not return order_id, trusting frontend order_id:', razorpay_order_id);
        }

        console.log('✅ Payment verified via Razorpay API - status is ' + paymentData.status + ' and order verified');
      } catch (error) {
        console.error('Error verifying payment via Razorpay API:', error);
        return res.status(400).json({
          success: false,
          error: 'Failed to verify payment via Razorpay API',
        });
      }
    } else {
      // Signature exists, verify it cryptographically
      console.log('🔐 Verifying payment signature cryptographically');
      const secret = process.env.RAZORPAY_KEY_SECRET!;
      const signatureBody = `${razorpay_order_id}|${razorpay_payment_id}`;
      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(signatureBody)
        .digest('hex');

      if (expectedSignature !== razorpay_signature) {
        console.warn(`Invalid signature for payment ${razorpay_payment_id}`);
        return res.status(400).json({
          success: false,
          error: 'Payment verification failed - invalid signature',
        });
      }
      
      console.log('✅ Signature verified successfully');
    }

    // Validate remaining required fields
    if (!taskId) {
      console.error('Missing taskId');
      return res.status(400).json({
        success: false,
        error: 'Missing taskId',
      });
    }
    if (!userId) {
      console.error('Missing userId');
      return res.status(400).json({
        success: false,
        error: 'Missing userId',
      });
    }

    // Prevent duplicate payments - check if payment already exists
    // Wrap in try-catch to handle potential gRPC/credential errors
    let paymentsSnapshot;
    try {
      paymentsSnapshot = await adminDb
        .collection('payments')
        .where('razorpayPaymentId', '==', razorpay_payment_id)
        .get();
    } catch (queryError: any) {
      console.error('❌ Error querying Firestore for duplicate payments:', queryError);
      
      // If it's a credential/decoder error, provide helpful message
      if (queryError.message?.includes('DECODER') || queryError.message?.includes('unsupported')) {
        console.error('💡 This is likely a Firebase Admin credential issue.');
        console.error('   Check that FIREBASE_PRIVATE_KEY in .env is properly formatted.');
        return res.status(500).json({
          success: false,
          error: 'Firebase authentication error. Please check server configuration.',
        });
      }
      
      // For other errors, continue (might be network issue, but we should still try to save)
      console.warn('⚠️ Continuing despite query error - will attempt to save payment');
      paymentsSnapshot = { empty: true } as any; // Assume no duplicates if query fails
    }

    if (!paymentsSnapshot.empty) {
      console.warn(`Duplicate payment detected: ${razorpay_payment_id}`);
      return res.status(400).json({
        success: false,
        error: 'This payment has already been processed',
      });
    }

    // Save payment record to Firestore using Admin SDK
    const paymentId = `payment_${razorpay_payment_id}`;
    const paymentData = {
      userId,
      taskId,
      razorpayPaymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      status: 'completed',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      verifiedAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    // Save payment record to Firestore using Admin SDK
    try {
      await adminDb.collection('payments').doc(paymentId).set(paymentData);
      console.log('✅ Payment record saved to Firestore');
    } catch (saveError: any) {
      console.error('❌ Failed to save payment record:', saveError);
      
      // If it's a credential/decoder error, fail the request
      if (saveError.message?.includes('DECODER') || saveError.message?.includes('unsupported')) {
        console.error('💡 This is a Firebase Admin credential issue.');
        return res.status(500).json({
          success: false,
          error: 'Firebase authentication error. Please check server configuration.',
        });
      }
      
      // For other errors, still try to update goal
      throw saveError;
    }

    // Update goal status to 'failed_paid' in Firestore using Admin SDK
    // Use set with merge to handle case where goal document might not exist
    try {
      await adminDb.collection('goals').doc(taskId).set(
        {
          status: 'failed_paid',
          paidAt: admin.firestore.FieldValue.serverTimestamp(),
          paymentId: paymentId,
        },
      { merge: true }
    );
      console.log('✅ Goal status updated to failed_paid');
    } catch (updateError: any) {
      console.error('❌ Failed to update goal status:', updateError);
      
      // If it's a credential/decoder error, still return success since payment is saved
      if (updateError.message?.includes('DECODER') || updateError.message?.includes('unsupported')) {
        console.warn('⚠️ Goal update failed due to credential issue, but payment is recorded');
        // Return success since payment was saved
        return res.status(200).json({
          success: true,
          message: 'Payment verified and recorded. Goal update may be pending.',
          paymentId: paymentId,
        });
      }
      
      // Don't fail the entire request if goal update fails - payment is already recorded
      console.warn('⚠️ Payment recorded but goal update failed. Payment ID:', paymentId);
    }

    return res.status(200).json({
      success: true,
      message: 'Payment verified and recorded successfully',
      paymentId: paymentId,
    });
  } catch (error: any) {
    console.error('Payment verification error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to verify payment',
    });
  }
};
