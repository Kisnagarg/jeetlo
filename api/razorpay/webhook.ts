import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';
import admin from 'firebase-admin';
import { adminDb } from '../lib/firebaseAdmin.js';

interface RazorpayWebhookEvent {
  id: string;
  event: string;
  created_at: number;
  payload: {
    payment: {
      entity: {
        id: string;
        entity: string;
        amount: number;
        currency: string;
        status: string;
        order_id: string;
        invoice_id: string | null;
        international: boolean;
        method: string;
        amount_refunded: number;
        refund_status: string | null;
        captured: boolean;
        description: string;
        card_id: string | null;
        bank: string | null;
        wallet: string | null;
        vpa: string | null;
        email: string;
        contact: string;
        notes: {
          taskId?: string;
          email?: string;
          goalText?: string;
          createdAt?: string;
          [key: string]: any;
        };
        fee: number;
        tax: number;
        error_code: string | null;
        error_description: string | null;
        error_source: string | null;
        error_reason: string | null;
        acquirer_data: {
          auth_code: string | null;
          [key: string]: any;
        };
        created_at: number;
      };
    };
  };
}

interface WebhookResponse {
  status: string;
  message?: string;
  orderId?: string;
}

/**
 * Razorpay Webhook Handler
 * Handles payment.captured events securely
 * Always verify webhook signature before processing
 */
export default async (
  req: VercelRequest,
  res: VercelResponse
) => {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      status: 'error',
      message: 'Method not allowed',
    });
  }

  try {
    const razorpaySignature = req.headers['x-razorpay-signature'] as string;
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET!;

    if (!razorpaySignature || !webhookSecret) {
      console.error('Missing webhook secret or signature header');
      return res.status(400).json({
        status: 'error',
        message: 'Webhook configuration error',
      });
    }

    // Get raw body string for signature verification
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      console.warn('Invalid webhook signature received');
      return res.status(400).json({
        status: 'error',
        message: 'Invalid webhook signature',
      });
    }

    const event = JSON.parse(body) as RazorpayWebhookEvent;

    // Only process payment.captured events
    if (event.event !== 'payment.captured') {
      console.log(`Webhook event received: ${event.event} - not processing`);
      return res.status(200).json({
        status: 'ok',
        message: `Event ${event.event} received and acknowledged`,
      });
    }

    const payment = event.payload.payment.entity;
    const taskId = payment.notes?.taskId;

    if (!taskId) {
      console.warn(`Payment ${payment.id} has no taskId in notes`);
      return res.status(200).json({
        status: 'ok',
        message: 'Payment captured but taskId not found in notes',
      });
    }

    // Check for duplicate webhook processing using Admin SDK
    const existingPayments = await adminDb
      .collection('payments')
      .where('razorpayPaymentId', '==', payment.id)
      .get();

    if (!existingPayments.empty) {
      console.log(`Payment ${payment.id} already processed - skipping duplicate`);
      return res.status(200).json({
        status: 'ok',
        message: 'Payment already processed',
        orderId: payment.order_id,
      });
    }

    // Record payment in Firestore using Admin SDK
    const paymentId = `payment_${payment.id}`;
    const paymentData = {
      userId: payment.notes?.email || payment.email,
      taskId,
      razorpayPaymentId: payment.id,
      razorpayOrderId: payment.order_id,
      amount: payment.amount / 100, // Convert from paise to rupees
      status: 'captured',
      method: payment.method,
      capturedAt: new Date(),
      webhookProcessedAt: new Date(),
    };

    await adminDb.collection('payments').doc(paymentId).set(paymentData);

    // Update goal status to 'failed_paid' if not already updated using Admin SDK
    // Note: Using 'goals' collection (not 'tasks') to match the app schema
    await adminDb.collection('goals').doc(taskId).set(
      {
        status: 'failed_paid',
        paidAt: new Date(),
        paymentId: paymentId,
      },
      { merge: true }
    );

    console.log(`Webhook: Payment ${payment.id} processed successfully for task ${taskId}`);

    return res.status(200).json({
      status: 'ok',
      message: 'Payment captured and recorded',
      orderId: payment.order_id,
    });
  } catch (error: any) {
    console.error('Webhook processing error:', error);
    // Still return 200 to acknowledge receipt and prevent Razorpay retries
    // with malformed data
    return res.status(200).json({
      status: 'ok',
      message: 'Webhook received but processing failed',
    });
  }
};
