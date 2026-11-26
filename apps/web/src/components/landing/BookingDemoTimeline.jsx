import React, { useState } from 'react';
import { CheckCircle2, Clock, MapPin, ShieldCheck, CreditCard, Star, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Booking Requested',
    desc: 'Customer selects appointment slot in Madurai and submits service address.',
    icon: Clock,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    step: 2,
    title: 'Provider Accepted',
    desc: 'Verified local technician reviews and accepts appointment request.',
    icon: CheckCircle2,
    color: 'from-indigo-600 to-purple-600',
  },
  {
    step: 3,
    title: 'On The Way',
    desc: 'Technician starts travel to customer location with live status sharing.',
    icon: MapPin,
    color: 'from-purple-600 to-pink-500',
  },
  {
    step: 4,
    title: 'Service in Progress',
    desc: 'Customer verifies 4-digit start code with technician to begin work safely.',
    icon: ShieldCheck,
    color: 'from-pink-500 to-amber-500',
  },
  {
    step: 5,
    title: 'Service Completed',
    desc: 'Technician finishes work, customer inspects quality and confirms completion.',
    icon: CheckCircle2,
    color: 'from-amber-500 to-emerald-500',
  },
  {
    step: 6,
    title: 'Payment & Review',
    desc: 'Fast online checkout via Razorpay or Cash, followed by genuine review rating.',
    icon: Star,
    color: 'from-emerald-500 to-teal-500',
  },
];

export const BookingDemoTimeline = () => {
  const [activeStep, setActiveStep] = useState(3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-purple-600 uppercase tracking-widest">
            Interactive Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            How a Booking Progresses in Real-Time
          </h2>
          <p className="text-sm text-slate-600 mt-3">
            Click through the steps below to preview LOCALCONNECT's validated state machine and verification safeguards.
          </p>
        </div>

        {/* Step Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {steps.map((s) => (
            <button
              key={s.step}
              onClick={() => setActiveStep(s.step)}
              className={`p-3 rounded-2xl text-left border transition-all ${
                activeStep === s.step
                  ? 'border-purple-600 bg-purple-50/70 shadow-md ring-2 ring-purple-600/20'
                  : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/80'
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold ${
                    activeStep === s.step
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {s.step}
                </span>
                <span className="text-xs font-bold text-slate-900 truncate">{s.title}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Active Step Preview Card */}
        {(() => {
          const current = steps[activeStep - 1];
          const Icon = current.icon;
          return (
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-purple-300 border border-white/10 mb-4">
                    <span>Step {current.step} of 6</span>
                  </div>
                  <h3 className="text-3xl font-extrabold text-white mb-3">{current.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-lg mb-6">
                    {current.desc}
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveStep((prev) => (prev % 6) + 1)}
                      className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 font-semibold text-xs text-white transition-all flex items-center gap-2 shadow-md"
                    >
                      <span>Next Step Simulation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Mock Phone UI Screen */}
                <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700 shadow-xl max-w-sm mx-auto w-full">
                  <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
                    <span className="text-xs font-bold text-slate-300">Booking #LC-4821</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase">
                      Live
                    </span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Status:</span>
                      <span className="text-purple-300 font-bold">{current.title}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Service:</span>
                      <span className="text-white font-medium">Switchboard & MCB Repair</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Technician:</span>
                      <span className="text-white font-medium">Ramesh Kumar (SparkWave)</span>
                    </div>
                    {activeStep === 4 && (
                      <div className="p-3 bg-purple-900/40 rounded-xl border border-purple-500/30 text-center">
                        <span className="text-[10px] text-purple-200 block mb-1">
                          Share this Start OTP with technician:
                        </span>
                        <span className="text-xl font-extrabold tracking-widest text-emerald-400">
                          8 3 9 1
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
};

export default BookingDemoTimeline;
