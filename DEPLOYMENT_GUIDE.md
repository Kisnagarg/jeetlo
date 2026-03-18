# Deployment & Testing Guide

## Local Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Razorpay account (sandbox for testing)
- Firebase project with Firestore enabled
- Vercel CLI (for local function testing)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
```bash
# Create local env file
cp .env.example .env.local

# Add your credentials (see ENV_SETUP.md)
nano .env.local
```

### 3. Start Development Server
```bash
npm run dev
```

The app will run at `http://localhost:5173`

## Firebase Setup

### Create a Firestore Database

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Go to Firestore Database
4. Click "Create Database"
5. Choose "Start in test mode" (for development)
6. Select your region

### Set Up Collections

You need to create the following Firestore collections:

#### `goals` Collection
```
- id (string) - Goal ID
- text (string) - Goal text
- deadline (string) - ISO date string
- amount (number) - Stake amount in rupees
- email (string) - User email
- avatar (string) - Avatar emoji
- status (string) - 'open', 'completed', 'failed', 'failed_paid'
- userId (string) - Firebase Auth UID
- createdAt (timestamp)
- paidAt (timestamp, optional)
- paymentId (string, optional)
```

#### `payments` Collection
```
- id (string) - Payment ID
- userId (string) - User UID or email
- taskId (string) - Associated goal ID
- razorpayPaymentId (string)
- razorpayOrderId (string)
- amount (number)
- status (string) - 'pending', 'completed', 'captured', 'failed'
- createdAt (timestamp)
- verifiedAt (timestamp, optional)
- capturedAt (timestamp, optional)
```

### Enable Authentication

1. Go to Authentication in Firebase Console
2. Enable "Email/Password" provider
3. Enable "Google" provider (optional)

## Razorpay Setup for Testing

### Create Test Account

1. Sign up at [Razorpay](https://razorpay.com)
2. Go to Dashboard > Settings > API Keys
3. You'll find test and live keys
4. Use test keys for development

### Test Payment Cards

Use these test cards in Razorpay Checkout (Sandbox mode):

**Success Card:**
- Card: 4111 1111 1111 1111
- Expiry: Any future date (e.g., 12/25)
- CVV: Any 3 digits (e.g., 123)

**Failed Card:**
- Card: 4000 0000 0000 0002
- Expiry: Any future date
- CVV: Any 3 digits

## Testing Locally

### Test Order Creation

```bash
curl -X POST http://localhost:3000/api/razorpay/create-order \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50000,
    "taskId": "test-task-1",
    "email": "test@example.com",
    "goalText": "Complete the project"
  }'
```

Expected response:
```json
{
  "success": true,
  "orderId": "order_xxxxx",
  "amount": 50000,
  "currency": "INR"
}
```

### Test Payment Verification

After completing a payment through the UI, the verification happens automatically.

To test manually, you need:
1. Valid Razorpay payment ID
2. Valid Razorpay order ID
3. Valid HMAC signature

The frontend handles this automatically, but for manual testing:

```bash
curl -X POST http://localhost:3000/api/razorpay/verify-payment \
  -H "Content-Type: application/json" \
  -d '{
    "razorpay_payment_id": "pay_xxxxx",
    "razorpay_order_id": "order_xxxxx",
    "razorpay_signature": "signature_here",
    "taskId": "test-task-1",
    "userId": "user@example.com"
  }'
```

## Deploying to Vercel

### 1. Connect GitHub Repository

```bash
# If not already connected
vercel --prod
```

### 2. Set Environment Variables in Vercel

```bash
# Using Vercel CLI
vercel env add RAZORPAY_KEY_ID
vercel env add RAZORPAY_KEY_SECRET
vercel env add RAZORPAY_WEBHOOK_SECRET
# Add all Firebase variables...

# Or via Vercel Dashboard:
# Project > Settings > Environment Variables
```

### 3. Configure Razorpay Webhook

1. In Razorpay Dashboard > Settings > Webhooks
2. Add new webhook:
   - **URL:** `https://your-vercel-domain.vercel.app/api/razorpay/webhook`
   - **Events:** `payment.captured`
   - **Active:** Yes

3. Copy the signing secret and set it as `RAZORPAY_WEBHOOK_SECRET` in Vercel

### 4. Deploy

```bash
git push origin main
# Vercel automatically deploys on push

# Or manually:
vercel --prod
```

### 5. Verify Deployment

- Frontend: `https://your-vercel-domain.vercel.app`
- API: `https://your-vercel-domain.vercel.app/api/razorpay/create-order`

Check logs:
```bash
vercel logs
```

## Production Checklist

- [ ] Firebase Firestore security rules configured
- [ ] Razorpay in Live mode (not test)
- [ ] All environment variables set in Vercel
- [ ] Webhook URL updated to production domain
- [ ] CORS configured if needed
- [ ] Firebase Auth domain whitelisted
- [ ] SSL certificate verified (Vercel handles this)
- [ ] Test payment flow end-to-end

## Firestore Security Rules (Production)

Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Goals: Only user can read/write their own goals
    match /goals/{goalId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
    
    // Payments: Only user can read their payments
    match /payments/{paymentId} {
      allow read: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
      allow write: if false; // Payments are immutable after creation
    }
  }
}
```

## Troubleshooting

### API Routes Not Found
- Ensure files are in `/api/razorpay/` directory
- Check file names match exactly
- Vercel should auto-discover `.ts` files

### Payment Verification Fails
- Verify `RAZORPAY_KEY_SECRET` is correct
- Check request body includes all required fields
- Ensure signature verification logic matches Razorpay docs

### Webhook Not Triggering
- Confirm webhook URL is exactly right in Razorpay dashboard
- Check Vercel logs for incoming requests
- Ensure `RAZORPAY_WEBHOOK_SECRET` matches Razorpay

### Firestore Errors
- Check Firebase credentials are correct
- Verify Firestore is enabled in Firebase project
- Check security rules allow your operations
- Ensure collections exist before writing

## Support

- Razorpay Docs: https://razorpay.com/docs/
- Firebase Docs: https://firebase.google.com/docs
- Vercel Docs: https://vercel.com/docs/functions
