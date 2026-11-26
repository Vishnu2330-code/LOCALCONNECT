import React, { useEffect, useState } from 'react';
import api from '@localconnect/api-client';

export const AdminAuditLogsPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.getAdminAuditLogs();
        if (res.data) setLogs(res.data);
      } catch (err) {
        console.error('Failed to load audit logs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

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
        <h1 className="text-2xl font-extrabold text-white">System Administrative Audit Trail</h1>
        <p className="text-xs text-slate-400 mt-1">Immutable security log of all privileged platform changes</p>
      </div>

      <div className="bg-adminSurface rounded-2xl border border-slate-800 overflow-hidden">
        {logs.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500">
            No privileged administrative operations recorded yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-800 text-xs">
            {logs.map((log) => (
              <div key={log._id} className="p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 font-mono font-bold text-[10px]">
                      {log.action}
                    </span>
                    <span className="text-slate-400">{log.targetType}: {log.targetId}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Admin: {log.adminId?.fullName || 'Super Administrator'}</p>
                </div>
                <span className="text-[11px] text-slate-500">{new Date(log.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAuditLogsPage;
