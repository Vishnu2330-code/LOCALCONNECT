import React, { useEffect, useState } from 'react';
import { Plus, Clock, Layers, ArrowRight } from 'lucide-react';
import api from '@localconnect/api-client';
import { useAuthStore } from '../../store/useAuthStore';
import { formatINR, INITIAL_CATEGORIES } from '@localconnect/shared';

export const ProviderServicesPage = () => {
  const { user } = useAuthStore();
  const [services, setServices] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // New service form state
  const [name, setName] = useState('');
  const [categorySlug, setCategorySlug] = useState('electrician');
  const [description, setDescription] = useState('');
  const [basePricePaise, setBasePricePaise] = useState(29900);
  const [visitChargePaise, setVisitChargePaise] = useState(9900);
  const [estimatedDurationMinutes, setEstimatedDurationMinutes] = useState(60);

  const fetchServices = async () => {
    try {
      const res = await api.getServices({ providerId: user?._id || user?.id });
      if (res.data) setServices(res.data);
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [user]);

  const handleCreateService = async (e) => {
    e.preventDefault();
    try {
      await api.client.post('/services', {
        name,
        categorySlug,
        description,
        basePricePaise: Number(basePricePaise),
        visitChargePaise: Number(visitChargePaise),
        estimatedDurationMinutes: Number(estimatedDurationMinutes),
      });
      setShowAddModal(false);
      setName('');
      setDescription('');
      fetchServices();
    } catch (err) {
      alert(err.message || 'Failed to create service listing');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Manage Service Listings</h1>
            <p className="text-xs text-slate-500 mt-0.5">Offerings visible to Madurai customers on the marketplace</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-sm flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Service</span>
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-48 bg-slate-200 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center">
            <p className="text-xs text-slate-500 mb-4">You have not created any service listings yet.</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold"
            >
              Create Your First Service
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-2 py-0.5 rounded">
                      {s.categorySlug}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {s.estimatedDurationMinutes}m
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{s.name}</h3>
                  <p className="text-xs text-slate-600 line-clamp-3 mb-4">{s.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-semibold">Base Price</span>
                    <span className="text-base font-extrabold text-slate-900">{formatINR(s.basePricePaise)}</span>
                  </div>
                  <span className="text-xs text-emerald-600 font-semibold">Active</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Service Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Add New Marketplace Service</h3>
              <form onSubmit={handleCreateService} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Service Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Split AC Jet Washing"
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                    <select
                      value={categorySlug}
                      onChange={(e) => setCategorySlug(e.target.value)}
                      className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    >
                      {INITIAL_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Duration (Mins)</label>
                    <input
                      type="number"
                      required
                      value={estimatedDurationMinutes}
                      onChange={(e) => setEstimatedDurationMinutes(e.target.value)}
                      className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Base Price (Paise, 29900 = ₹299)</label>
                    <input
                      type="number"
                      required
                      value={basePricePaise}
                      onChange={(e) => setBasePricePaise(e.target.value)}
                      className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Visit Charge (Paise)</label>
                    <input
                      type="number"
                      value={visitChargePaise}
                      onChange={(e) => setVisitChargePaise(e.target.value)}
                      className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                  <textarea
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Details about included checks, materials, and diagnostics..."
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs"
                  >
                    Save Service
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProviderServicesPage;
