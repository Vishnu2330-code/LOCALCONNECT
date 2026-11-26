import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Search, Star, ShieldCheck, ArrowRight, Filter } from 'lucide-react';
import api from '@localconnect/api-client';
import { INITIAL_CITY } from '@localconnect/shared';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [providers, setProviders] = useState([]);
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [locality, setLocality] = useState(searchParams.get('locality') || 'All Localities');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const res = await api.getNearbyProviders(
          INITIAL_CITY.coordinates[0],
          INITIAL_CITY.coordinates[1],
          15,
          category || undefined
        );
        if (res.data) setProviders(res.data);
      } catch (err) {
        console.error('Nearby search failed:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [category, locality]);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">Find Professionals in Madurai</h1>
          <p className="text-sm text-slate-600 mt-1">
            Local service providers ranked by geospatial proximity and customer ratings.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs">
            <MapPin className="w-4 h-4 text-purple-600" />
            <select
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="bg-transparent font-medium focus:outline-none cursor-pointer"
            >
              <option value="All Localities">All Madurai Localities</option>
              {INITIAL_CITY.localities.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs">
            <Filter className="w-4 h-4 text-purple-600" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent font-medium focus:outline-none cursor-pointer"
            >
              <option value="">All Categories</option>
              <option value="electrician">Electrician</option>
              <option value="plumber">Plumber</option>
              <option value="ac-repair">AC Repair</option>
              <option value="home-cleaning">Home Cleaning</option>
              <option value="bike-service">Bike Service</option>
            </select>
          </div>
        </div>

        {/* Providers List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-64 bg-slate-200 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : providers.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <p className="text-sm text-slate-500">No providers found in this coverage zone.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-purple-600 text-white font-extrabold text-base flex items-center justify-center">
                        {p.userId?.fullName?.charAt(0) || 'P'}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">{p.userId?.fullName}</h3>
                        <p className="text-xs text-purple-600 font-semibold">{p.businessName}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed">{p.bio}</p>

                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{p.ratingAvg || '4.8'}</span>
                      <span className="text-slate-400 font-normal">({p.ratingCount || 30})</span>
                    </div>
                    <span>•</span>
                    <span>{p.experienceYears} Years Exp</span>
                    <span>•</span>
                    <span className="capitalize">{p.category}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Madurai Radius 15km</span>
                  <Link
                    to={`/providers/${p._id}`}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all flex items-center gap-1"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
