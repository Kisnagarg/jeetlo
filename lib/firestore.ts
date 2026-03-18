import {
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  where,
  UpdateData,
  writeBatch,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { UserGoal, Payment, GoalStatus } from '../types';

/**
 * Save a goal to Firestore
 * Goal object should already include userId
 */
export const saveGoal = async (goal: UserGoal): Promise<void> => {
  try {
    const goalData = {
      ...goal,
      createdAt: goal.createdAt || Date.now(),
    };

    await setDoc(doc(db, 'goals', goal.id), goalData);
  } catch (error) {
    console.error('Error saving goal:', error);
    throw error;
  }
};

/**
 * Save a goal with userId parameter (legacy support)
 */
export const saveGoalWithUserId = async (userId: string, goal: Omit<UserGoal, 'userId'>): Promise<void> => {
  const goalWithUserId: UserGoal = {
    ...goal,
    userId,
  };
  return saveGoal(goalWithUserId);
};

/**
 * Get all goals for a user
 */
export const getUserGoals = async (userId: string): Promise<UserGoal[]> => {
  try {
    const q = query(collection(db, 'goals'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => doc.data() as UserGoal);
  } catch (error) {
    console.error('Error fetching user goals:', error);
    throw error;
  }
};

/**
 * Save payment record
 */
export const savePayment = async (payment: Payment): Promise<void> => {
  try {
    const paymentData = {
      ...payment,
      createdAt: payment.createdAt || Date.now(),
    };

    await setDoc(doc(db, 'payments', payment.id), paymentData);
  } catch (error) {
    console.error('Error saving payment:', error);
    throw error;
  }
};

/**
 * Get payment by Razorpay Payment ID
 */
export const getPaymentByRazorpayId = async (razorpayPaymentId: string): Promise<Payment | null> => {
  try {
    const q = query(
      collection(db, 'payments'),
      where('razorpayPaymentId', '==', razorpayPaymentId)
    );
    const snapshot = await getDocs(q);
    return snapshot.empty ? null : (snapshot.docs[0].data() as Payment);
  } catch (error) {
    console.error('Error fetching payment:', error);
    throw error;
  }
};

/**
 * Get all payments for a user
 */
export const getUserPayments = async (userId: string): Promise<Payment[]> => {
  try {
    const q = query(collection(db, 'payments'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => doc.data() as Payment);
  } catch (error) {
    console.error('Error fetching user payments:', error);
    throw error;
  }
};

/**
 * Update goal and payment atomically
 * Call this after payment verification
 */
export const updateGoalAndPayment = async (
  goalId: string,
  paymentId: string,
  userId: string
): Promise<void> => {
  try {
    const batch = writeBatch(db);

    // Update goal
    const goalRef = doc(db, 'goals', goalId);
    batch.update(goalRef, {
      status: 'failed_paid',
      paidAt: Date.now(),
      paymentId,
    });

    // Update payment
    const paymentRef = doc(db, 'payments', paymentId);
    batch.update(paymentRef, {
      status: 'verified',
      verifiedAt: Date.now(),
    });

    await batch.commit();
  } catch (error) {
    console.error('Error updating goal and payment:', error);
    throw error;
  }
};

/**
 * Get all goals for a specific user
 */
export const getGoalsByUserId = async (userId: string): Promise<UserGoal[]> => {
  try {
    const q = query(collection(db, 'goals'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => doc.data() as UserGoal);
  } catch (error) {
    console.error('Error fetching user goals:', error);
    throw error;
  }
};

/**
 * Update a goal's status
 */
export const updateGoalStatus = async (goalId: string, status: GoalStatus): Promise<void> => {
  try {
    const goalRef = doc(db, 'goals', goalId);
    await updateDoc(goalRef, { status });
    console.log('✅ Goal status updated:', goalId, status);
  } catch (error) {
    console.error('Error updating goal status:', error);
    throw error;
  }
};

/**
 * Delete a goal permanently (only for open goals before any payment)
 */
export const deleteGoal = async (goalId: string): Promise<void> => {
  try {
    const goalRef = doc(db, 'goals', goalId);
    await deleteDoc(goalRef);
    console.log('🗑️ Goal deleted:', goalId);
  } catch (error) {
    console.error('Error deleting goal:', error);
    throw error;
  }
};
