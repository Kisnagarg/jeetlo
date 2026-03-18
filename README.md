<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Go Do It - Cartoon Motivational Goal Tracker

Commitment app with Razorpay payment integration. Users set goals with financial stakes—if they fail to complete by the deadline, they pay the amount they committed.

## Features

- 🎯 **Goal Setting** - Multi-step goal creation with deadline and financial stakes
- 💳 **Razorpay Payments** - Secure payment processing for failed goals
- 🔒 **Firebase Authentication** - Email/Google login
- 📊 **Dashboard** - Track open, completed, and failed goals
- 🎨 **Cartoon Mascot** - Motivational avatar feedback
- 🎉 **Confetti Rewards** - Celebration animations on success

## Tech Stack

- **Frontend:** React 19 + Vite + TypeScript + TailwindCSS
- **Backend:** Vercel Serverless Functions
- **Database:** Firebase Firestore
- **Payments:** Razorpay (INR)
- **Authentication:** Firebase Auth
- **Hosting:** Vercel

## Quick Start

### 1. Setup
```bash
npm install
cp .env.example .env.local
```

### 2. Add Credentials
Edit `.env.local`:
```
VITE_RAZORPAY_KEY_ID=your_key_id
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
# ... see ENV_SETUP.md for complete list
```

### 3. Run
```bash
npm run dev
```

Visit `http://localhost:5173`

## Documentation

- **[RAZORPAY_QUICK_START.md](RAZORPAY_QUICK_START.md)** - 5-minute setup guide
- **[ENV_SETUP.md](ENV_SETUP.md)** - Environment variables configuration
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Deploy to Vercel with Razorpay
- **[RAZORPAY_INTEGRATION.md](RAZORPAY_INTEGRATION.md)** - Technical architecture
- **[INTEGRATION_SUMMARY.md](INTEGRATION_SUMMARY.md)** - Architecture diagrams

## Payment Flow

```
User Creates Goal (₹100 stake)
         ↓
Deadline Passes → User Marks "Failed"
         ↓
Clicks "PAY NOW"
         ↓
Razorpay Checkout (Secure Payment)
         ↓
Backend Verifies Signature
         ↓
Goal Status → "failed_paid" ✓
Payment Saved to Firestore
```

## How It Works

### Goal Creation
1. User enters goal text and chooses deadline
2. Selects financial stake (₹100-₹1000)
3. Provides email and selects avatar
4. Goal saved to Firestore with status "open"

### Completing a Goal
- User marks goal as "completed" before deadline
- No payment required
- Goal saved with status "completed"

### Failed Goal (Payment Required)
- Deadline passes or user marks as "failed"
- Payment button appears: "I FAILED - PAY NOW"
- Click → Razorpay Checkout opens
- User enters card details
- Payment processed securely
- Backend verifies signature
- Firestore updated: status "failed_paid"

## API Routes

All routes run on Vercel serverless functions:

### `POST /api/razorpay/create-order`
Creates a Razorpay order (server-side, uses secret key)
```json
{
  "amount": 5000,
  "taskId": "goal_123",
  "email": "user@example.com",
  "goalText": "Complete project"
}
```

### `POST /api/razorpay/verify-payment`
Verifies payment signature (never trust frontend)
```json
{
  "razorpay_payment_id": "pay_123",
  "razorpay_order_id": "order_123",
  "razorpay_signature": "signature",
  "taskId": "goal_123",
  "userId": "user_id"
}
```

### `POST /api/razorpay/webhook`
Handles Razorpay `payment.captured` webhooks
- Signature verification
- Duplicate payment prevention
- Firestore updates

## Security

- ✅ Secret keys only on backend (Vercel)
- ✅ HMAC-SHA256 signature verification
- ✅ Webhook signature validation
- ✅ Duplicate payment detection
- ✅ Atomic Firestore transactions
- ✅ No sensitive data in logs

## Environment Variables

**Frontend** (`VITE_*` - safe to expose):
- `VITE_RAZORPAY_KEY_ID` - Razorpay public key
- `VITE_FIREBASE_*` - Firebase config

**Backend** (set in Vercel):
- `RAZORPAY_KEY_SECRET` - Keep secret!
- `RAZORPAY_WEBHOOK_SECRET` - Keep secret!
- Firebase credentials

See [ENV_SETUP.md](ENV_SETUP.md) for details.

## Firestore Collections

### `goals`
```typescript
{
  id: string;
  text: string;
  deadline: string;
  amount: number;
  email: string;
  avatar: string;
  status: 'open' | 'completed' | 'failed' | 'failed_paid';
  userId: string;
  createdAt: timestamp;
  paidAt?: timestamp;
  paymentId?: string;
}
```

### `payments`
```typescript
{
  id: string;
  userId: string;
  taskId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  amount: number;
  status: 'completed' | 'captured';
  createdAt: timestamp;
  verifiedAt: timestamp;
}
```

## Deployment

### To Vercel

1. **Push code**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   ```bash
   vercel
   ```

3. **Set environment variables** (Vercel Dashboard)
   - All `RAZORPAY_*` variables
   - All `FIREBASE_*` variables

4. **Configure Razorpay webhook**
   - URL: `https://your-domain.vercel.app/api/razorpay/webhook`
   - Event: `payment.captured`
   - Copy signing secret → Set as `RAZORPAY_WEBHOOK_SECRET`

5. **Deploy**
   ```bash
   vercel --prod
   ```

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for step-by-step.

## Testing

### Local
```bash
npm run dev
# Test card: 4111 1111 1111 1111
# CVV: Any 3 digits
```

### Production
Use live Razorpay mode with real cards.

## Files Structure

```
project/
├── api/razorpay/              # Vercel Serverless Functions
│   ├── create-order.ts
│   ├── verify-payment.ts
│   └── webhook.ts
├── components/                # React Components
│   ├── PaymentButton.tsx      # NEW: Payment UI
│   ├── Dashboard.tsx          # UPDATED: Payment section
│   └── ...
├── lib/                       # Utilities
│   ├── firebase.ts           # NEW: Firebase config
│   ├── firestore.ts          # NEW: Firestore helpers
│   └── razorpay.ts           # NEW: Razorpay helpers
├── types.ts                  # UPDATED: Payment types
├── README.md                 # This file
├── ENV_SETUP.md             # Environment guide
├── DEPLOYMENT_GUIDE.md      # Vercel deployment
└── .env.example             # Environment template
```

## Support

- **Razorpay Docs:** https://razorpay.com/docs
- **Firebase Docs:** https://firebase.google.com/docs
- **Vercel Docs:** https://vercel.com/docs/functions
- **React Docs:** https://react.dev

## License

MIT
