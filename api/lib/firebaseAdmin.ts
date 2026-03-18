import admin from 'firebase-admin';

/**
 * Firebase Admin SDK initialization
 * Used for server-side Firestore operations that bypass security rules
 * 
 * Environment variables required:
 * - FIREBASE_PROJECT_ID: Your Firebase project ID
 * - FIREBASE_CLIENT_EMAIL: Service account email from Firebase service account key
 * - FIREBASE_PRIVATE_KEY: Private key from Firebase service account key (with \n replaced)
 */

let adminDbInstance: admin.firestore.Firestore | null = null;

/**
 * Initialize Firebase Admin SDK lazily
 * Only initializes when actually needed (on first use)
 * This prevents errors during module load when env vars aren't set
 */
function getAdminDb(): admin.firestore.Firestore {
  if (adminDbInstance) {
    return adminDbInstance;
  }

  // Check if already initialized
  if (!admin.apps.length) {
    // DEBUG: Log environment variable status
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;
    
    console.log('🔍 ADMIN ENV DEBUG:', {
      project: projectId ? '✅ defined' : '❌ undefined',
      email: clientEmail ? '✅ defined' : '❌ undefined',
      keyExists: !!rawPrivateKey,
      keyLength: rawPrivateKey?.length || 0,
      keyStartsWith: rawPrivateKey?.substring(0, 30) || 'N/A',
      keyHasNewlines: rawPrivateKey?.includes('\n') || rawPrivateKey?.includes('\\n'),
      nodeEnv: process.env.NODE_ENV,
      vercelEnv: process.env.VERCEL ? 'yes' : 'no',
    });

    if (!projectId || !clientEmail || !rawPrivateKey) {
      const error = new Error(
        'Firebase Admin credentials not configured. ' +
        'Required environment variables: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY. ' +
        'Get these from Firebase Console → Project Settings → Service Accounts → Generate New Private Key'
      );
      console.error('❌ Missing Firebase Admin credentials. Required env vars:');
      console.error('   - FIREBASE_PROJECT_ID:', projectId ? '✅' : '❌');
      console.error('   - FIREBASE_CLIENT_EMAIL:', clientEmail ? '✅' : '❌');
      console.error('   - FIREBASE_PRIVATE_KEY:', rawPrivateKey ? '✅' : '❌');
      console.error('   📝 Get these from Firebase Console → Project Settings → Service Accounts');
      console.error('');
      console.error('💡 For local development:');
      console.error('   1. Create .env file (NOT .env.local) in project root');
      console.error('   2. Add FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY');
      console.error('   3. Run: vercel dev');
      console.error('');
      console.error('💡 For production:');
      console.error('   Set in Vercel Dashboard → Settings → Environment Variables');
      throw error;
    }

    // Format private key properly to fix OpenSSL decoder errors
    // Handle: escaped newlines, quoted strings, and raw newlines
    let privateKey = rawPrivateKey
      .replace(/\\n/g, '\n')  // Replace escaped newlines (\n) with actual newlines
      .replace(/^["']|["']$/g, '')  // Remove surrounding quotes
      .replace(/^`|`$/g, '')  // Remove backticks if present
      .trim();

    // Validate that key contains BEGIN marker
    if (!privateKey.includes('BEGIN PRIVATE KEY') && !privateKey.includes('BEGIN RSA PRIVATE KEY')) {
      console.error('❌ Private key format is invalid - missing BEGIN marker');
      console.error('   Key preview (first 100 chars):', privateKey.substring(0, 100));
      throw new Error('Invalid private key format: missing BEGIN PRIVATE KEY marker');
    }

    // Ensure proper PEM format - each line should be separate
    // If the key is all on one line, try to reformat it
    if (!privateKey.includes('\n') && privateKey.length > 100) {
      console.warn('⚠️ Private key appears to be on one line, attempting to reformat...');
      // Try to insert newlines every 64 characters (PEM standard)
      // But preserve the BEGIN/END markers
      const beginMatch = privateKey.match(/-----BEGIN[^-]+-----/);
      const endMatch = privateKey.match(/-----END[^-]+-----/);
      
      if (beginMatch && endMatch) {
        const beginMarker = beginMatch[0];
        const endMarker = endMatch[0];
        const keyBody = privateKey
          .replace(beginMarker, '')
          .replace(endMarker, '')
          .replace(/\s/g, ''); // Remove all whitespace
        
        // Split into 64-character lines
        const formattedBody = keyBody.match(/.{1,64}/g)?.join('\n') || keyBody;
        privateKey = `${beginMarker}\n${formattedBody}\n${endMarker}`;
        console.log('✅ Private key reformatted successfully');
      } else {
        console.warn('⚠️ Could not find BEGIN/END markers, using key as-is');
      }
    }

    // Ensure key has newlines (required for PEM format)
    // If still no newlines after processing, add them around the key body
    if (!privateKey.includes('\n') && privateKey.length > 100) {
      const beginMatch = privateKey.match(/-----BEGIN[^-]+-----/);
      const endMatch = privateKey.match(/-----END[^-]+-----/);
      
      if (beginMatch && endMatch) {
        const beginMarker = beginMatch[0];
        const endMarker = endMatch[0];
        const keyBody = privateKey
          .replace(beginMarker, '')
          .replace(endMarker, '')
          .trim();
        
        // Add newline after BEGIN and before END
        privateKey = `${beginMarker}\n${keyBody}\n${endMarker}`;
        console.log('✅ Added newlines to private key');
      }
    }

    // Final validation - just check for BEGIN marker (more lenient)
    if (!privateKey.includes('BEGIN') || !privateKey.includes('PRIVATE KEY')) {
      console.error('❌ Private key format validation failed - missing required markers');
      console.error('   Key preview (first 150 chars):', privateKey.substring(0, 150));
      throw new Error('Invalid private key format: missing BEGIN PRIVATE KEY marker');
    }

    try {
      // Initialize with explicit credential
      const credential = admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      });

      admin.initializeApp({
        credential,
        projectId, // Explicitly set project ID
      });

      console.log('✅ Firebase Admin SDK initialized successfully');
      console.log('ℹ️ Firestore connection will be validated on first use');
      
    } catch (error: any) {
      console.error('❌ Failed to initialize Firebase Admin SDK:', error);
      
      // Provide specific error guidance
      if (error.message?.includes('DECODER') || error.message?.includes('PEM') || error.message?.includes('unsupported')) {
        console.error('💡 OpenSSL/PEM decoder error detected.');
        console.error('   This usually means the private key format is incorrect.');
        console.error('');
        console.error('   Common issues:');
        console.error('   1. Key has escaped newlines (\\n) instead of actual newlines');
        console.error('   2. Key is wrapped in quotes that need to be removed');
        console.error('   3. Key is on a single line instead of multiple lines');
        console.error('');
        console.error('   Solution:');
        console.error('   In your .env file, ensure FIREBASE_PRIVATE_KEY is formatted as:');
        console.error('   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n"');
        console.error('   OR use actual newlines in the file (not escaped)');
      }
      
      throw error;
    }
  }

  adminDbInstance = admin.firestore();
  return adminDbInstance;
}

/**
 * Admin Firestore instance (lazy-loaded)
 * Use this for server-side operations that need to bypass security rules
 * 
 * Lazy initialization: Only initializes when first accessed
 * This prevents module load errors when env vars aren't configured
 */
export const adminDb = new Proxy({} as admin.firestore.Firestore, {
  get(_target, prop) {
    const db = getAdminDb();
    const value = (db as any)[prop];
    if (typeof value === 'function') {
      return value.bind(db);
    }
    return value;
  },
});

