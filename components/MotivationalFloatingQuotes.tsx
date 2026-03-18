import React from 'react';

export const MotivationalFloatingQuotes: React.FC = () => {
  return (
    <>
      {/* Local keyframes for gentle floating motion */}
      <style>
        {`
          @keyframes float-slow {
            0% { transform: translate3d(0, 0, 0); }
            50% { transform: translate3d(12px, -22px, 0); }
            100% { transform: translate3d(0, 0, 0); }
          }

          @keyframes float-slow-alt {
            0% { transform: translate3d(0, 0, 0); }
            50% { transform: translate3d(-14px, -18px, 0); }
            100% { transform: translate3d(0, 0, 0); }
          }
        `}
      </style>

      {/* Positioned as a background layer inside the landing page */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        {/* Nelson Mandela */}
        <div
          className="absolute max-w-xs text-[clamp(0.9rem,1.2vw,1.1rem)] leading-relaxed text-[#0F172A] opacity-[0.18] drop-shadow-[0_18px_40px_rgba(15,23,42,0.45)]"
          style={{
            top: '12%',
            left: '6%',
            animation: 'float-slow 18s ease-in-out infinite alternate',
          }}
        >
          <p className="font-semibold tracking-[0.18em] text-[0.65rem] text-[#6B7280] uppercase mb-1">
            Nelson Mandela
          </p>
          <p className="font-bold">
            “It always seems impossible until it’s done.”
          </p>
        </div>

        {/* Elon Musk (desktop / tablet only) */}
        <div
          className="absolute max-w-xs text-[clamp(0.9rem,1.2vw,1.1rem)] leading-relaxed text-[#0F172A] opacity-[0.16] hidden md:block drop-shadow-[0_18px_38px_rgba(15,23,42,0.4)]"
          style={{
            top: '22%',
            right: '8%',
            animation: 'float-slow-alt 20s ease-in-out infinite alternate',
          }}
        >
          <p className="font-semibold tracking-[0.18em] text-[0.65rem] text-[#6B7280] uppercase mb-1 text-right">
            Elon Musk
          </p>
          <p className="font-bold text-right">
            “I think it’s possible for ordinary people to choose to be extraordinary.”
          </p>
        </div>

        {/* Swami Vivekananda */}
        <div
          className="absolute max-w-xs text-[clamp(0.9rem,1.2vw,1.1rem)] leading-relaxed text-[#0F172A] opacity-[0.19] drop-shadow-[0_18px_40px_rgba(15,23,42,0.45)]"
          style={{
            bottom: '18%',
            left: '10%',
            animation: 'float-slow 19s ease-in-out infinite alternate',
          }}
        >
          <p className="font-semibold tracking-[0.18em] text-[0.65rem] text-[#6B7280] uppercase mb-1">
            Swami Vivekananda
          </p>
          <p className="font-bold">
            “Arise, awake, and stop not till the goal is reached.”
          </p>
        </div>

        {/* Bruce Lee (desktop / tablet only) */}
        <div
          className="absolute max-w-xs text-[clamp(0.9rem,1.2vw,1.1rem)] leading-relaxed text-[#0F172A] opacity-[0.16] hidden md:block drop-shadow-[0_18px_38px_rgba(15,23,42,0.4)]"
          style={{
            bottom: '20%',
            right: '12%',
            animation: 'float-slow-alt 17s ease-in-out infinite alternate',
          }}
        >
          <p className="font-semibold tracking-[0.18em] text-[0.65rem] text-[#6B7280] uppercase mb-1 text-right">
            Bruce Lee
          </p>
          <p className="font-bold text-right">
            “Do not pray for an easy life, pray for the strength to endure a difficult one.”
          </p>
        </div>

        {/* Steve Jobs (center, subtle, visible on all screens) */}
        <div
          className="absolute max-w-xs sm:max-w-sm text-[clamp(0.9rem,1.2vw,1.1rem)] leading-relaxed text-[#0F172A] opacity-[0.16] drop-shadow-[0_18px_40px_rgba(15,23,42,0.45)]"
          style={{
            top: '46%',
            left: '50%',
            transform: 'translateX(-50%)',
            animation: 'float-slow 21s ease-in-out infinite alternate',
          }}
        >
          <p className="font-semibold tracking-[0.18em] text-[0.65rem] text-[#6B7280] uppercase mb-1 text-center">
            Steve Jobs
          </p>
          <p className="font-bold text-center">
            “Your time is limited, so don’t waste it living someone else’s life.”
          </p>
        </div>
      </div>
    </>
  );
};


