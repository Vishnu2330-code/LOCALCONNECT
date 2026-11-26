import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, MapPin, Phone, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-purple-600 flex items-center justify-center text-white font-black text-lg">
                LC
              </div>
              <span className="font-heading font-extrabold text-xl text-white">
                LOCAL<span className="text-purple-400">CONNECT</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('common.subheading')}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Local Professionals in Madurai</span>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wider uppercase">
              {t('categories.title')}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/services/electrician" className="hover:text-purple-400 transition-colors">
                  {t('categories.electrician')}
                </Link>
              </li>
              <li>
                <Link to="/services/plumber" className="hover:text-purple-400 transition-colors">
                  {t('categories.plumber')}
                </Link>
              </li>
              <li>
                <Link to="/services/ac-repair" className="hover:text-purple-400 transition-colors">
                  {t('categories.acRepair')}
                </Link>
              </li>
              <li>
                <Link to="/services/home-cleaning" className="hover:text-purple-400 transition-colors">
                  {t('categories.homeCleaning')}
                </Link>
              </li>
              <li>
                <Link to="/services/bike-service" className="hover:text-purple-400 transition-colors">
                  {t('categories.bikeService')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Coverage in Madurai */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wider uppercase">
              Service Areas
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Fast doorstep service across Madurai localities:
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-300">
              <span className="px-2 py-0.5 rounded bg-slate-800">KK Nagar</span>
              <span className="px-2 py-0.5 rounded bg-slate-800">Anna Nagar</span>
              <span className="px-2 py-0.5 rounded bg-slate-800">Simmakkal</span>
              <span className="px-2 py-0.5 rounded bg-slate-800">Tallakulam</span>
              <span className="px-2 py-0.5 rounded bg-slate-800">Mattuthavani</span>
            </div>
          </div>

          {/* Contact & Partner */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wider uppercase">
              For Providers & Help
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <Link
                to="/provider/register"
                className="inline-block px-4 py-2 rounded-lg bg-purple-600/30 text-purple-300 border border-purple-500/40 hover:bg-purple-600 hover:text-white transition-all font-semibold"
              >
                Join as a Professional →
              </Link>
              <div className="flex items-center gap-2 pt-2">
                <Mail className="w-4 h-4 text-purple-400" />
                <span>support@localconnect.in</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-400" />
                <span>+91 98765 00001 (Madurai Helpdesk)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 LOCALCONNECT Marketplace. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-400">Terms of Service</Link>
            <a href="http://localhost:5174" target="_blank" rel="noreferrer" className="text-purple-400 hover:underline">
              Administrator Portal ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
