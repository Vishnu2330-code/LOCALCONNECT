import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, MapPin, Clock, Award, Phone, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import api from '@localconnect/api-client';
import { formatINR } from '@localconnect/shared';

export const ProviderProfilePage = () => {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const [profileRes, reviewsRes] = await Promise.all([
          api.getProviderById(id),
          api.client.get(`/providers/${id}/reviews`),
        ]);
        if (profileRes.data) setProvider(profileRes.data);
        if (reviewsRes.data) setReviews(reviewsRes.data);
      } catch (err) {
        console.error('Failed to load provider profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Provider profile not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-black text-3xl flex items-center justify-center shadow-md">
                {provider.userId?.fullName?.charAt(0) || 'P'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-slate-900">{provider.userId?.fullName}</h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Partner
                  </span>
                </div>
                <p className="text-sm font-semibold text-purple-600 mt-0.5">{provider.businessName}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-3">
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span>{provider.ratingAvg || '4.8'}</span>
                    <span className="text-slate-400 font-normal">({provider.ratingCount || 30} reviews)</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-slate-400" />
                    <span>{provider.experienceYears} Years in Madurai</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>Service Radius: 15 km</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              {provider.services?.[0] && (
                <Link
                  to={`/customer/book/${provider.services[0]._id}`}
                  className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md text-center"
                >
                  Book Appointment Now
                </Link>
              )}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">About the Professional</h3>
            <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">{provider.bio}</p>
          </div>
        </div>

        {/* Services Catalog */}
        <div className="mb-12">
          <h2 className="text-xl font-extrabold text-slate-900 mb-6">Services Offered</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {provider.services?.map((srv) => (
              <div
                key={srv._id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-base font-bold text-slate-900">{srv.name}</h3>
                    <span className="text-xs text-slate-500">{srv.estimatedDurationMinutes}m</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{srv.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-semibold">Service Charge</span>
                    <span className="text-base font-extrabold text-slate-900">{formatINR(srv.basePricePaise)}</span>
                  </div>
                  <Link
                    to={`/customer/book/${srv._id}`}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Customer Reviews */}
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 mb-6">Customer Reviews & Ratings</h2>
          {reviews.length === 0 ? (
            <p className="text-xs text-slate-500">No reviews yet for this provider.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div key={rev._id} className="bg-white p-5 rounded-2xl border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-900">{rev.customerId?.fullName || 'Customer'}</span>
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 italic">"{rev.reviewText}"</p>
                  {rev.providerResponse && (
                    <div className="mt-3 p-2.5 bg-purple-50 rounded-xl border border-purple-100 text-xs text-purple-900">
                      <span className="font-bold text-[10px] uppercase text-purple-700 block mb-0.5">
                        Provider Response:
                      </span>
                      {rev.providerResponse}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProviderProfilePage;
