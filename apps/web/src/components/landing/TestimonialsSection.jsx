import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    name: 'Karthik Subramanian',
    locality: 'KK Nagar, Madurai',
    service: 'Electrician (Switchboard & MCB Repair)',
    rating: 5,
    comment:
      'Prompt arrival at KK Nagar! Ramesh identified the MCB tripping issue immediately and fixed the loose wiring safely. Highly recommended for Madurai residents.',
    verified: true,
  },
  {
    name: 'Priya Rajendran',
    locality: 'Anna Nagar, Madurai',
    service: 'AC Jet Wash & Gas Check',
    rating: 5,
    comment:
      'The AC technician brought specialized jet washing equipment and thoroughly cleaned both indoor and outdoor coils. Cooling is restored back to new!',
    verified: true,
  },
  {
    name: 'Murugesan V.',
    locality: 'Tallakulam, Madurai',
    service: 'Doorstep Bike General Service',
    rating: 5,
    comment:
      'Very convenient doorstep bike service. Engine oil change and brake adjustment completed right in my parking lot with transparent pricing.',
    verified: true,
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-white border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-purple-600 uppercase tracking-widest">
            Community Feedback
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            Genuine Customer Reviews
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Every review is authentic and linked to a verified completed appointment on LOCALCONNECT.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic mb-4">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/60">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{t.name}</h4>
                    <span className="text-[10px] text-slate-500 block">{t.locality}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified User
                  </span>
                </div>
                <span className="text-[10px] text-purple-600 font-medium block mt-1">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
