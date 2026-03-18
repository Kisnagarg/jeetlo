
import React, { useState, useEffect } from 'react';
import { UserGoal, GoalStatus } from '../types';
import { Mascot } from './Mascot';
import PaymentButton from './PaymentButton';
import { CheckCircle2, XCircle, Clock, DollarSign, ChevronRight } from 'lucide-react';

interface DashboardProps {
  goals: UserGoal[];
  onUpdateStatus: (id: string, status: GoalStatus) => void;
  onDeleteGoal: (id: string) => void;
  onNewGoal: () => void;
  userId?: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ goals, onUpdateStatus, onDeleteGoal, onNewGoal, userId = 'guest' }) => {
  const [selectedGoalForDeadline, setSelectedGoalForDeadline] = useState<UserGoal | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<string | null>(null);

  useEffect(() => {
    // Check for open goals that have reached their deadline
    const now = new Date().getTime();
    const overdue = goals.find(g => g.status === 'open' && new Date(g.deadline).getTime() <= now);
    if (overdue) {
      setSelectedGoalForDeadline(overdue);
    }
  }, [goals]);

  const stats = {
    active: goals.filter(g => g.status === 'open').length,
    completed: goals.filter(g => g.status === 'completed').length,
    failed: goals.filter(g => g.status === 'failed').length,
  };

  const openTasks = goals.filter(g => g.status === 'open');
  const pastTasks = goals.filter(g => g.status !== 'open');

  const getDaysLeft = (deadline: string) => {
    const diff = new Date(deadline).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] pb-20">
      <main className="max-w-6xl mx-auto px-4 pt-10">
        {/* Welcome & Stats */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl font-bungee mb-2 text-[#111111]">HEY CHAMP!</h2>
              <p className="text-xl font-bold text-[#6B7280] uppercase tracking-tight">Let's finish what you started.</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white border border-black/5 p-4 rounded-2xl text-center shadow-[0_18px_45px_rgba(15,23,42,0.10)]">
                <div className="text-2xl font-bungee text-[#111111]">{stats.active}</div>
                <div className="text-[10px] font-bungee text-gray-500">ACTIVE</div>
              </div>
              <div className="bg-white border border-black/5 p-4 rounded-2xl text-center shadow-[0_18px_45px_rgba(15,23,42,0.10)]">
                <div className="text-2xl font-bungee text-green-600">{stats.completed}</div>
                <div className="text-[10px] font-bungee text-gray-500">DONE</div>
              </div>
              <div className="bg-white border border-black/5 p-4 rounded-2xl text-center shadow-[0_18px_45px_rgba(15,23,42,0.10)]">
                <div className="text-2xl font-bungee text-red-600">{stats.failed}</div>
                <div className="text-[10px] font-bungee text-gray-500">FAILED</div>
              </div>
            </div>
          </div>
        </section>

        {/* Open Tasks */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8 text-[#111111]">
            <span className="text-3xl">🔥</span>
            <h3 className="text-3xl font-bungee">OPEN TASKS</h3>
          </div>

          {openTasks.length === 0 ? (
            <div className="bg-white border border-dashed border-gray-300 rounded-3xl p-12 text-center shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
              <p className="font-bungee text-gray-500 text-xl">NO ACTIVE GOALS. GET TO WORK!</p>
              <button onClick={onNewGoal} className="mt-4 text-[#111111] font-bungee hover:underline">START SOMETHING BIG</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {openTasks.map(goal => {
                const daysLeft = getDaysLeft(goal.deadline);
                const isDueSoon = daysLeft <= 3 && daysLeft >= 0;
                return (
                  <div key={goal.id} className="group bg-white border border-black/5 rounded-[24px] p-6 shadow-[0_22px_60px_rgba(15,23,42,0.18)] hover:-translate-y-2 hover:shadow-[0_26px_80px_rgba(15,23,42,0.24)] transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-4xl">{goal.avatar}</span>
                      <div className={`px-3 py-1 rounded-full border font-bungee text-[10px] ${isDueSoon ? 'bg-red-500 text-white animate-pulse border-red-500' : 'bg-slate-100 text-[#111111] border-black/10'}`}>
                        {isDueSoon ? 'DUE SOON' : 'ON TRACK'}
                      </div>
                    </div>
                    <h4 className="text-xl font-bungee mb-2 line-clamp-2 text-[#111111]">{goal.text}</h4>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm font-bold text-gray-600">
                        <Clock size={16} />
                        {daysLeft < 0 ? 'Deadline passed' : `${daysLeft} days left`}
                      </div>
                      <div className="flex items-center gap-2 text-sm font-bold text-[#111111]">
                        <DollarSign size={16} />
                        STAKE: ₹{Number(goal.amount) || 0}
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedGoalForDeadline(goal)}
                      className="w-full bg-[#111111] border border-black/10 font-bungee py-3 rounded-2xl text-white hover:bg-black transition-colors flex items-center justify-center gap-2"
                    >
                      UPDATE STATUS <ChevronRight size={20} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Cancel "${goal.text}"? This will permanently delete the goal. No payment will be charged.`)) {
                          onDeleteGoal(goal.id);
                        }
                      }}
                      className="w-full mt-2 font-bungee text-[11px] tracking-wide text-red-400 hover:text-red-600 py-1 transition-colors"
                    >
                      CANCEL GOAL
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Failed Goals (Not Yet Paid) */}
        <section className="mb-16">
          {goals.filter(g => g.status === 'failed' && !g.paidAt).length > 0 && (
            <>
              <div className="flex items-center gap-3 mb-8 text-red-600">
                <span className="text-3xl">💔</span>
                <h3 className="text-3xl font-bungee">FAILED GOALS - PAY UP!</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {goals.filter(g => g.status === 'failed' && !g.paidAt).map(goal => (
                  <div key={goal.id} className="bg-red-50 border-4 border-red-500 rounded-[32px] p-6 shadow-[8px_8px_0px_0px_rgba(220,38,38,1)]">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-4xl">{goal.avatar}</span>
                      <span className="px-3 py-1 rounded-full border-2 border-red-500 font-bungee text-[10px] bg-red-500 text-white">
                        UNPAID
                      </span>
                    </div>
                    <h4 className="text-xl font-bungee mb-2 line-clamp-2 text-red-900">{goal.text}</h4>
                    <div className="bg-white border-2 border-red-300 rounded-xl p-3 mb-6">
                      <p className="text-sm font-bold text-gray-600">AMOUNT DUE</p>
                      <p className="text-3xl font-bungee text-red-600">₹{Number(goal.amount) || 0}</p>
                    </div>
                    <PaymentButton
                      goal={goal}
                      userId={userId}
                      onPaymentSuccess={(paymentId) => {
                        setPaymentSuccess(paymentId);
                        onUpdateStatus(goal.id, 'failed_paid');
                      }}
                      onPaymentError={(error) => {
                        console.error('Payment error:', error);
                      }}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Past Tasks */}
        {pastTasks.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-8 text-navy-950">
              <span className="text-3xl">🏆</span>
              <h3 className="text-3xl font-bungee">THE ARCHIVE</h3>
            </div>
            <div className="space-y-4">
              {pastTasks.map(goal => (
                <div key={goal.id} className="flex items-center justify-between bg-white border border-black/5 p-4 rounded-2xl shadow-[0_18px_45px_rgba(15,23,42,0.10)]">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{goal.avatar}</span>
                    <div>
                      <h5 className={`font-bold text-navy-950 ${goal.status === 'failed' ? 'text-gray-400 line-through' : ''}`}>{goal.text}</h5>
                      <span className="text-[10px] font-bungee text-gray-500">{new Date(goal.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className={`px-4 py-1 rounded-full border font-bungee text-[10px] flex items-center gap-1 ${goal.status === 'completed' ? 'bg-green-500 text-white border-green-500' : goal.status === 'failed_paid' ? 'bg-slate-900 text-white border-slate-900' : 'bg-red-500 text-white border-red-500'}`}>
                    {goal.status === 'completed' ? <CheckCircle2 size={12} /> : goal.status === 'failed_paid' ? '💳' : <XCircle size={12} />}
                    {goal.status === 'failed_paid' ? 'PAID' : goal.status.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Payment Success Message */}
      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white border-8 border-black rounded-[40px] p-8 md:p-12 text-center relative overflow-hidden animate-in zoom-in duration-300">
            <Mascot mood="happy" />
            <h2 className="text-4xl font-bungee mt-8 mb-4 text-green-600">PAYMENT SUCCESSFUL!</h2>
            <p className="text-xl font-bold text-gray-600 mb-8">
              Your payment has been processed and recorded.
            </p>
            <button
              onClick={() => setPaymentSuccess(null)}
              className="w-full bg-green-500 text-white font-bungee py-6 rounded-3xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:shadow-none active:translate-y-1 transition-all"
            >
              CONTINUE
            </button>
          </div>
        </div>
      )}

      {/* Deadline Interaction Modal */}
      {selectedGoalForDeadline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white border-8 border-black rounded-[40px] p-8 md:p-12 text-center relative overflow-hidden animate-in zoom-in duration-300">
            <Mascot mood="excited" />
            <h2 className="text-4xl font-bungee mt-8 mb-4 text-navy-950">MOMENT OF TRUTH!</h2>
            <p className="text-xl font-bold text-gray-600 mb-8">
              Did you complete your goal:<br />
              <span className="text-orange-500 font-bungee">"{selectedGoalForDeadline.text}"</span>?
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => {
                  onUpdateStatus(selectedGoalForDeadline.id, 'completed');
                  setSelectedGoalForDeadline(null);
                }}
                className="bg-green-500 text-white font-bungee py-6 rounded-3xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 /> YES, I DID!
              </button>
              <button
                onClick={() => {
                  if (confirm(`You agreed to pay ₹${Number(selectedGoalForDeadline.amount) || 0} if you failed. Continue?`)) {
                    onUpdateStatus(selectedGoalForDeadline.id, 'failed');
                    setSelectedGoalForDeadline(null);
                  }
                }}
                className="bg-red-500 text-white font-bungee py-6 rounded-3xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <XCircle /> NO, I FAILED
              </button>
            </div>

            <button
              onClick={() => setSelectedGoalForDeadline(null)}
              className="mt-6 text-gray-500 font-bungee text-sm hover:underline hover:text-navy-950"
            >
              DECIDE LATER
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
