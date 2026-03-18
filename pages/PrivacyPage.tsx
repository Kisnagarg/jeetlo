import React from 'react';
import { Footer } from '../components/Footer';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050608] text-white flex flex-col">
      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-4 pt-24 pb-16">
          <div className="mb-8">
            <p className="font-bungee text-xs tracking-[0.25em] text-gray-400 uppercase mb-3">
              LEGAL
            </p>
            <h1 className="text-4xl md:text-5xl font-bungee tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm md:text-base text-gray-300 font-semibold leading-relaxed">
              This Privacy Policy explains how Go Do It collects, uses, and
              protects your information when you use our goal accountability
              platform.
            </p>
            <p className="mt-2 text-xs text-gray-500 font-semibold">
              Last Updated: February 2025
            </p>
          </div>

          <div className="space-y-8 text-sm md:text-base text-gray-200 font-semibold leading-relaxed">
            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you use Go Do It, we may collect the following types of
                information:
              </p>
              <ul className="mt-3 list-disc list-inside space-y-1 text-gray-200">
                <li>
                  <span className="font-bold">Account information</span> such as
                  your email address used to sign in.
                </li>
                <li>
                  <span className="font-bold">Goal data</span> that you create
                  within the platform, including goal descriptions, deadlines,
                  commitment amounts, and related status information.
                </li>
                <li>
                  <span className="font-bold">Technical data</span> such as
                  basic usage analytics, device information, and general
                  interaction patterns to improve the experience.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                2. Use of Firebase
              </h2>
              <p>
                Go Do It uses Firebase services (such as Firebase Authentication
                and Firestore) to securely handle authentication and data
                storage. Your email address and goal data may be stored in
                Firebase in accordance with their infrastructure and security
                practices. You can learn more about Firebase&apos;s privacy and
                security commitments in their official documentation.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                3. Payment Gateway Usage
              </h2>
              <p>
                When payment functionality is enabled, commitment-based payments
                may be processed through trusted third-party payment gateway
                providers (such as Razorpay or similar partners). Payment details
                such as card numbers or UPI credentials are handled directly by
                the payment gateway and are not stored by Go Do It. We may store
                high-level payment metadata (for example, whether a payment was
                successful) to keep your goal history accurate.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                4. How We Use Your Information
              </h2>
              <p>
                We use your information to operate and improve the platform,
                including:
              </p>
              <ul className="mt-3 list-disc list-inside space-y-1">
                <li>Creating and managing your account and goals.</li>
                <li>
                  Displaying your goal history, progress, and accountability
                  outcomes.
                </li>
                <li>
                  Communicating important updates related to your account or
                  service changes.
                </li>
                <li>
                  Improving product reliability, security, and user experience.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                5. No Sale of Personal Data
              </h2>
              <p>
                We do not sell your personal data. Your email address, goal
                details, and any other personally identifiable information are
                used solely to provide and improve the Go Do It experience and
                to meet legal, security, and compliance requirements.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                6. Data Retention and Deletion
              </h2>
              <p>
                We retain your information for as long as your account is active
                or as needed to operate the platform and meet our legal
                obligations. If you would like to request deletion of your
                account or goal data, you can contact us at{' '}
                <span className="font-bold">goodoit123@gmail.com</span>. After
                verifying your request, we will take reasonable steps to delete
                or anonymize your personal information, subject to any legal or
                compliance requirements.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                7. Data Security
              </h2>
              <p>
                We use reasonable technical and organizational measures, along
                with trusted infrastructure providers such as Firebase and
                payment gateways, to help protect your data from unauthorized
                access, alteration, or loss. However, no online service can
                guarantee absolute security, and you should also protect your
                own account credentials carefully.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                8. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. When we do,
                we will revise the &quot;last updated&quot; date and may provide
                additional notice where appropriate. Your continued use of Go Do
                It after any update means you accept the revised policy.
              </p>
            </section>

            <section>
              <h2 className="text-lg md:text-xl font-bungee mb-2">
                9. Contact
              </h2>
              <p>
                If you have questions about this Privacy Policy or how your data
                is handled, you can reach us at{' '}
                <span className="font-bold">goodoit123@gmail.com</span>.
              </p>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

