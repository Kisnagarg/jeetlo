import React from 'react';
import { Footer } from '../components/Footer';

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050608] text-white flex flex-col">
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-4 pt-24 pb-16">
          <div className="mb-8">
            <p className="font-bungee text-xs tracking-[0.25em] text-gray-400 uppercase mb-3">
              LEGAL
            </p>
            <h1 className="text-4xl md:text-5xl font-bungee tracking-tight">
              Terms of Use
            </h1>
            <p className="mt-3 text-sm md:text-base text-gray-300 font-semibold leading-relaxed">
              Welcome to Go Do It. By accessing or using this goal accountability
              platform, you agree to the following terms.
            </p>
            <p className="mt-2 text-xs text-gray-500 font-semibold">
              Last Updated: February 2025
            </p>
          </div>

          <div className="space-y-8 text-sm md:text-base text-gray-200 font-semibold leading-relaxed">
            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                1. Service Description
              </h2>
              <p>
                Go Do It is a goal accountability platform that helps you set
                clear commitments, track your progress, and optionally attach a
                financial consequence if you fail to meet your self-declared
                deadline. The platform is designed to encourage follow-through
                and personal responsibility, not to provide financial services,
                investment advice, or gambling products.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                2. Acceptance of Platform Rules
              </h2>
              <p>
                By creating an account or using Go Do It, you confirm that you
                are at least 18 years old and that you understand and accept the
                platform rules. You agree to use the platform only for lawful,
                personal goal-setting and accountability, and not for any
                prohibited, harmful, or misleading purposes.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                3. Commitment-Based Payments
              </h2>
              <p>
                Certain goals may involve a commitment amount that you agree to
                pay if you self-report or are otherwise recorded as having
                failed your goal. These payments are designed to increase your
                accountability and are not deposits, investments, or wagers.
                When payment functionality is enabled, processing is handled by
                trusted third-party payment gateways (such as Razorpay or similar
                providers), subject to their own terms and conditions.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                4. Your Responsibilities
              </h2>
              <p>
                You are fully responsible for the accuracy of the information
                you provide, including your goals, deadlines, and commitment
                amounts. You are also responsible for maintaining the security
                of your account and for any activity that occurs under your
                credentials. You should only commit amounts that you can
                reasonably afford and that are appropriate for your personal
                situation.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                5. Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by law, Go Do It and its owners,
                team members, and partners are not liable for any indirect,
                incidental, special, consequential, or punitive damages, or any
                loss of data, revenue, or opportunity arising from your use of
                the platform. The service is provided on an &quot;as is&quot;
                and &quot;as available&quot; basis without warranties of any
                kind, express or implied.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                6. Changes to the Service
              </h2>
              <p>
                We may update, modify, or temporarily suspend parts of the
                platform from time to time to improve performance, add features,
                or address security and compliance needs. We will make
                reasonable efforts to ensure that the core accountability
                experience remains stable and usable.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                7. Updates to These Terms
              </h2>
              <p>
                We may revise these Terms of Use periodically. When we make
                material changes, we will update the &quot;last updated&quot;
                date and may provide additional notice where appropriate.
                Continued use of Go Do It after changes take effect constitutes
                your acceptance of the updated terms.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                8. Governing Law
              </h2>
              <p>
                These Terms of Use are governed by and construed in accordance
                with the laws of India. Any disputes arising from or relating to
                your use of Go Do It or these Terms shall be subject to the
                exclusive jurisdiction of the competent courts in India. If you
                have a concern, we encourage you to first contact us at
                goodoit123@gmail.com so we can try to resolve it amicably.
              </p>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

