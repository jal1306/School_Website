import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, Mail, ShieldCheck, ArrowRight, GraduationCap } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile, contact } = useSiteData();

  const schoolName = profile?.school_name || 'Nalanda Horizon International School';
  const tagline = profile?.tagline || 'Rooted in Values, Ready for the World';

  return (
    <>
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#091929] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-300">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Admissions Open 2027–28 (Nursery to Grade XII)
            </span>
            {contact?.phone && (
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                {contact.phone}
              </a>
            )}
            {contact?.email && (
              <a
                href={`mailto:${contact.email}`}
                className="hidden md:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                {contact.email}
              </a>
            )}
          </div>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-amber-300 font-medium transition"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            Admin Portal
          </Link>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E7E0D3] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0 mr-4">
              <div className="w-10 h-10 xl:w-11 xl:h-11 rounded-xl bg-[#0F2942] text-amber-300 flex items-center justify-center shadow-sm group-hover:bg-[#173A5B] transition shrink-0">
                <GraduationCap className="w-5 h-5 xl:w-6 xl:h-6" />
              </div>
              <div className="leading-tight">
                <div className="font-serif font-bold text-sm xl:text-base text-[#0F2942] tracking-tight whitespace-nowrap">
                  {schoolName}
                </div>
                <div className="text-[10px] xl:text-[11px] uppercase tracking-wider text-[#C86D2D] font-semibold whitespace-nowrap">
                  {tagline}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-2.5 xl:px-3 py-2 rounded-lg text-xs xl:text-sm font-medium whitespace-nowrap transition ${
                      isActive
                        ? 'text-[#0F2942] bg-[#F2ECE1] font-semibold'
                        : 'text-slate-600 hover:text-[#0F2942] hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Primary CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <Link
                to="/admission"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                Admissions
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                aria-label="Toggle Menu"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2.5 rounded-xl border border-[#E7E0D3] text-[#0F2942] hover:bg-[#F2ECE1] transition"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E7E0D3] px-4 py-4 space-y-1 shadow-lg">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-700 hover:bg-[#FAF8F4]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-[#E7E0D3] flex flex-col gap-2">
              <Link
                to="/admission"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C86D2D] text-white text-sm font-semibold"
              >
                Apply / Admission Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E7E0D3] text-[#0F2942] text-sm font-medium"
              >
                <ShieldCheck className="w-4 h-4" />
                Staff Admin Panel
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
