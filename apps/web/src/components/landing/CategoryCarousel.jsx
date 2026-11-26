import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Zap, Droplet, Wind, Sparkles, Bike, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { INITIAL_CATEGORIES, formatINR } from '@localconnect/shared';

const iconMap = {
  Zap: Zap,
  Droplet: Droplet,
  Wind: Wind,
  Sparkles: Sparkles,
  Bike: Bike,
};

export const CategoryCarousel = () => {
  const { t, i18n } = useTranslation();
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    if (carouselRef.current) carouselRef.current.scrollBy({ left: -320, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (carouselRef.current) carouselRef.current.scrollBy({ left: 320, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-purple-600 uppercase tracking-widest">
              Verified Marketplace Services
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              {t('categories.title')}
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              {t('categories.subtitle')}
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={scrollLeft}
              className="p-2.5 rounded-full bg-white border border-slate-200 hover:border-purple-300 hover:bg-purple-50 text-slate-700 transition-colors shadow-xs"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="p-2.5 rounded-full bg-white border border-slate-200 hover:border-purple-300 hover:bg-purple-50 text-slate-700 transition-colors shadow-xs"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none scroll-smooth"
        >
          {INITIAL_CATEGORIES.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Zap;
            const displayName = i18n.language === 'ta' && cat.nameTa ? cat.nameTa : cat.name;
            const displayDesc = i18n.language === 'ta' && cat.descriptionTa ? cat.descriptionTa : cat.description;

            return (
              <div
                key={cat.id}
                className="min-w-[280px] sm:min-w-[320px] max-w-[340px] snap-start bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all mb-5 shadow-xs">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                    {displayName}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {displayDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-slate-400">Starts From</span>
                    <p className="text-base font-extrabold text-slate-900">
                      {formatINR(cat.startingPricePaise)}
                    </p>
                  </div>
                  <Link
                    to={`/services/${cat.id}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 group-hover:bg-purple-600 group-hover:text-white text-slate-700 transition-all"
                  >
                    <span>{t('common.explore')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryCarousel;
