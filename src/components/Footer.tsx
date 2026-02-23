import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a2332 0%, #0f172a 100%)' }}>
      {/* Decorative orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 orb" style={{ background: 'radial-gradient(circle, #A8D8EA 0%, transparent 70%)', opacity: 0.1 }} />
      <div className="absolute bottom-0 right-0 w-64 h-64 orb" style={{ background: 'radial-gradient(circle, #FFB6C1 0%, transparent 70%)', opacity: 0.1 }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
                MM
              </div>
              <div>
                <div className="font-bold text-white text-sm leading-tight">Morabi Merge</div>
                <div className="text-xs text-gray-400 leading-tight">Solutions</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Crafting innovative digital solutions that transform ideas into powerful software products.
            </p>
            <div className="flex gap-3">
              <a href="mailto:info@morabimerge.com"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(168, 216, 234, 0.15)' }}>
                <Mail size={16} className="text-blue-300" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Services</h4>
            <ul className="space-y-2">
              {['Custom Software', 'Mobile Apps', 'Web Development', 'UI/UX Design', 'API Integration', 'Cloud Solutions'].map(s => (
                <li key={s}>
                  <Link to="/services" className="text-gray-400 text-sm hover:text-blue-300 transition-colors duration-200 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-blue-400 opacity-60" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Company</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Team', to: '/team' },
                { label: 'Contact', to: '/contact' },
              ].map(item => (
                <li key={item.label}>
                  <Link to={item.to} className="text-gray-400 text-sm hover:text-pink-300 transition-colors duration-200 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-pink-400 opacity-60" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin size={15} className="text-blue-300 mt-0.5 shrink-0" />
                Lahore, Pakistan
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Phone size={15} className="text-pink-300 mt-0.5 shrink-0" />
                +92 300 0000000
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Mail size={15} className="text-blue-300 mt-0.5 shrink-0" />
                info@morabimerge.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {currentYear} Morabi Merge Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
