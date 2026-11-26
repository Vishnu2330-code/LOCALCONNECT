import React, { useEffect, useState } from 'react';
import { ShieldCheck, Check, X, FileText, ExternalLink, AlertCircle } from 'lucide-react';
import api from '@localconnect/api-client';

export const AdminVerificationsPage = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchProviders = async () => {
    try {
      const res = await api.getAdminProviders();
      if (res.data) setProviders(res.data);
    } catch (err) {
      console.error('Failed to load admin providers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const handleDecision = async (providerId, action) => {
    setActionLoading(true);
    try {
      let reason = '';
      if (action === 'reject') {
        reason = prompt('Enter rejection reason for provider notice:') || 'Document requirements not met';
      }
      await api.verifyProvider(providerId, action, reason);
      await fetchProviders();
    } catch (err) {
      alert(err.message || 'Action failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Provider Verification Management</h1>
        <p className="text-xs text-slate-400 mt-1">Screen identities and trade licenses for Madurai technicians</p>
      </div>

      <div className="bg-adminSurface rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 text-xs font-bold uppercase tracking-wider text-slate-400">
          All Registered Providers ({providers.length})
        </div>

        <div className="divide-y divide-slate-800">
          {providers.map((p) => (
            <div key={p._id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <h3 className="text-sm font-bold text-white">{p.userId?.fullName}</h3>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      p.verificationStatus === 'approved'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : p.verificationStatus === 'rejected'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {p.verificationStatus.replace(/_/g, ' ')}
                  </span>
                </div>

                <p className="text-xs text-purple-400 font-semibold">{p.businessName} • {p.category}</p>
                <p className="text-xs text-slate-400 mt-0.5">{p.userId?.email} • {p.userId?.phone}</p>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2 max-w-xl">{p.bio}</p>

                {/* Uploaded Documents */}
                <div className="flex items-center gap-2 mt-3">
                  {p.verificationDocuments?.map((doc, idx) => (
                    <a
                      key={idx}
                      href={doc.docUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-700"
                    >
                      <FileText className="w-3.5 h-3.5 text-purple-400" />
                      <span className="capitalize">{doc.docType.replace('_', ' ')}</span>
                      <ExternalLink className="w-3 h-3 text-slate-500" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                {p.verificationStatus !== 'approved' && (
                  <button
                    disabled={actionLoading}
                    onClick={() => handleDecision(p._id, 'approve')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                )}
                {p.verificationStatus !== 'rejected' && (
                  <button
                    disabled={actionLoading}
                    onClick={() => handleDecision(p._id, 'reject')}
                    className="px-4 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminVerificationsPage;
