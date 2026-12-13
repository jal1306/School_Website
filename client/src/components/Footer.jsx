import { Link } from 'react-router-dom';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
  ArrowUpRight,
} from 'lucide-react';
import { useSiteData } from '../context/SiteContext';

export default function Footer() {
  const { profile, contact } = useSiteData();

  const socialLinks = [
    { href: contact?.facebook_url, icon: Facebook, label: 'Facebook' },
    { href: contact?.instagram_url, icon: Instagram, label: 'Instagram' },
    { href: contact?.youtube_url, icon: Youtube, label: 'YouTube' },
    { href: contact?.linkedin_url, icon: Linkedin, label: 'LinkedIn' },
    { href: contact?.twitter_url, icon: Twitter, label: 'Twitter' },
  ].filter((item) => item.href);

  return (
    <footer className="bg-[#091929] text-slate-300 pt-16 pb-24 sm:pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white leading-tight">
                  {profile?.school_name || 'Nalanda Horizon International School'}
                </h3>
                <p className="text-xs text-amber-300 font-medium">
                  {profile?.tagline || 'Rooted in Values, Ready for the World'}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {profile?.short_intro ||
                'Nurturing curious, compassionate, and future-ready learners from Nursery to Grade XII.'}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-2.5 pt-1">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#C86D2D] text-slate-300 hover:text-white flex items-center justify-center transition"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Explore School
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-amber-300 transition">About & History</Link></li>
              <li><Link to="/academics" className="hover:text-amber-300 transition">Academics & Curriculum</Link></li>
              <li><Link to="/facilities" className="hover:text-amber-300 transition">Campus Facilities</Link></li>
              <li><Link to="/events" className="hover:text-amber-300 transition">News & Events</Link></li>
              <li><Link to="/gallery" className="hover:text-amber-300 transition">Photo Gallery</Link></li>
              <li><Link to="/achievements" className="hover:text-amber-300 transition">Student Achievements</Link></li>
            </ul>
          </div>

          {/* Admissions & Portal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Admissions & Help
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/admission" className="hover:text-amber-300 transition">Admission Process</Link></li>
              <li><Link to="/admission#enquiry-form" className="hover:text-amber-300 transition">Submit Admission Enquiry</Link></li>
              <li><Link to="/contact" className="hover:text-amber-300 transition">Schedule a Campus Visit</Link></li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 transition font-medium"
                >
                  Staff & Admin Panel
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Office
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {contact?.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{contact.address}</span>
                </li>
              )}
              {contact?.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{contact.phone}</span>
                </li>
              )}
              {contact?.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{contact.email}</span>
                </li>
              )}
              {contact?.office_timings && (
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{contact.office_timings}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {profile?.school_name || 'Nalanda Horizon International School'}. All rights reserved.
          </p>
          <p>CBSE Affiliation & Holistic K–12 Education</p>
        </div>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E7E0D3] px-3 py-2.5 flex items-center gap-2 shadow-2xl">
        {contact?.phone && (
          <a
            href={`tel:${contact.phone.replace(/\s+/g, '')}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[#0F2942] text-[#0F2942] text-xs font-semibold"
          >
            <Phone className="w-3.5 h-3.5" />
            Call School
          </a>
        )}
        <Link
          to="/admission#enquiry-form"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#C86D2D] text-white text-xs font-semibold"
        >
          Enquire Now
        </Link>
      </div>
    </footer>
  );
}
