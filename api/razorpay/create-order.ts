import { VercelRequest, VercelResponse } from '@vercel/node';
import Razorpay from 'razorpay';

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

interface CreateOrderRequest {
  amount: number; // in INR (smallest unit: paise)
  taskId: string;
  email: string;
  goalText: string;
}

interface CreateOrderResponse {
  success: boolean;
  orderId?: string;
  amount?: number;
  currency?: string;
  error?: string;
}

export default async (
  req: VercelRequest,
  res: VercelResponse
) => {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      success: false, 
      error: 'Method not allowed' 
    });
  }

  try {
    const { amount, taskId, email, goalText } = req.body as CreateOrderRequest;

    // Validate input
    if (!amount || !taskId || !email || !goalText) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: amount, taskId, email, goalText',
      });
    }

    // Validate amount (minimum 100 paise = ₹1)
    if (amount < 100) {
      return res.status(400).json({
        success: false,
        error: 'Amount must be at least ₹1 (100 paise)',
      });
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: amount, // in paise
      currency: 'INR',
      receipt: `receipt_${taskId}_${Date.now()}`,
      notes: {
        taskId,
        email,
        goalText,
        createdAt: new Date().toISOString(),
      },
    });

    return res.status(201).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error('Razorpay order creation error:', error);

    // Handle specific Razorpay errors
    if (error.statusCode === 401) {
      return res.status(401).json({
        success: false,
        error: 'Invalid Razorpay credentials',
      });
    }

    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to create payment order',
    });
  }
};
