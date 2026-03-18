import React from 'react';
import { Footer } from '../components/Footer';

export const RefundPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050608] text-white flex flex-col">
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-4 pt-24 pb-16">
          <div className="mb-8">
            <p className="font-bungee text-xs tracking-[0.25em] text-gray-400 uppercase mb-3">
              LEGAL
            </p>
            <h1 className="text-4xl md:text-5xl font-bungee tracking-tight">
              Refund Policy
            </h1>
            <p className="mt-3 text-sm md:text-base text-gray-300 font-semibold leading-relaxed">
              This Refund Policy explains how commitment-based payments are
              treated on Go Do It.
            </p>
            <p className="mt-2 text-xs text-gray-500 font-semibold">
              Last Updated: February 2025
            </p>
          </div>

          <div className="space-y-8 text-sm md:text-base text-gray-200 font-semibold leading-relaxed">
            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                1. Nature of Payments
              </h2>
              <p>
                Payments made through Go Do It are commitment-based. When you
                set a goal with a commitment amount, you agree that this amount
                may be charged if you fail to meet your own goal and deadline.
                These payments are intended to reinforce accountability and are
                not deposits, investments, or wagers.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                2. Non-Refundable Once Processed
              </h2>
              <p>
                Once a payment for a failed goal has been successfully
                processed, it is{' '}
                <span className="font-bold">non-refundable</span>, except in
                cases of confirmed technical errors such as duplicate charges.
                By confirming a goal and its commitment amount, you explicitly
                acknowledge and accept this no-refund condition before payment
                is initiated. Please only commit amounts that you are
                comfortable staking against your own follow-through.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                3. Technical Errors and Duplicate Charges
              </h2>
              <p>
                In the rare event of a clear technical error (for example,
                duplicate charges or confirmed payment failures) we will review
                the situation in good faith. Where appropriate and after
                validation with the payment gateway, we may initiate a
                correction or refund for the erroneous portion of the
                transaction.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                4. Disputes and Chargebacks
              </h2>
              <p>
                If you believe a payment was taken in error, please contact us
                first so we can review the details with you and, where needed,
                with the payment gateway. Unresolved disputes may also be
                handled through your bank or payment provider&apos;s standard
                dispute processes, in accordance with their policies.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                5. Contact for Payment Issues
              </h2>
              <p>
                If you have questions about a payment or believe that a
                technical error has occurred, please contact us at{' '}
                <span className="font-bold">goodoit123@gmail.com</span> with
                relevant details (such as date, approximate time, and reference
                information, if available). We will review your request calmly
                and professionally.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                6. Goal Cancellation Before Deadline
              </h2>
              <p>
                If you choose to cancel an active goal before its deadline has
                passed and before any payment has been initiated, you may do so
                from your dashboard. Cancelling a goal in this state permanently
                removes it and{' '}
                <span className="font-bold">no payment will be charged</span>.
                Once a goal's deadline has passed and a payment has been
                initiated or completed, the terms in Section 2 apply and no
                refund will be issued.
              </p>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

