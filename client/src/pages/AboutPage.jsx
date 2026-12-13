import { Link } from 'react-router-dom';
import { Compass, Target, History, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteContext';
import PageHeader from '../components/PageHeader';
import SmartImage from '../components/SmartImage';

export default function AboutPage() {
  const { profile } = useSiteData();

  return (
    <div>
      <PageHeader
        title="About Our School"
        subtitle={
          profile?.tagline ||
          'Discover our educational philosophy, two-decade legacy, and leadership committed to every child’s flourishing.'
        }
        breadcrumb="About Us"
      />

      {/* School Introduction & Campus Visual */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
              School Introduction
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942]">
              {profile?.school_name || 'Nalanda Horizon International School'}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {profile?.short_intro}
            </p>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">
              {profile?.about_intro}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E7E0D3]">
              <SmartImage
                src={profile?.banner_image || '/uploads/seed/hero-campus.jpg'}
                alt="School campus"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* School History */}
      <section className="py-16 bg-[#F2ECE1] border-y border-[#E7E0D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E7E0D3] shadow-xs">
            <div className="flex items-center gap-3 text-[#C86D2D] font-bold text-xs uppercase tracking-widest mb-3">
              <History className="w-4 h-4" />
              Our Heritage & Milestones
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942] mb-4">
              School History
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed whitespace-pre-line">
              {profile?.about_history}
            </p>

            {profile?.stats?.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-[#EFE9DE]">
                {profile.stats.map((st, idx) => (
                  <div key={idx}>
                    <div className="font-serif text-3xl font-bold text-[#0F2942]">{st.value}</div>
                    <div className="text-sm font-semibold text-[#C86D2D]">{st.label}</div>
                    <div className="text-xs text-slate-500">{st.detail}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#0F2942] text-white rounded-3xl p-8 sm:p-10 shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-300/30 text-amber-300 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">Our Vision</h2>
            <p className="text-slate-200 leading-relaxed text-base sm:text-lg">
              {profile?.vision}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E7E0D3] shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1B6B58]/10 text-[#1B6B58] flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942]">
              Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              {profile?.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Principal / Director Message */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#E7E0D3] shadow-md overflow-hidden grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SmartImage
              src={profile?.principal_photo || '/uploads/seed/principal-portrait.jpg'}
              alt={profile?.principal_name || 'Principal'}
              fallbackSrc="/uploads/seed/principal-portrait.jpg"
              className="w-full h-96 lg:h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
              Principal / Director Message
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#0F2942]">
              {profile?.principal_name}
            </h2>
            <p className="text-sm font-semibold text-[#1B6B58] -mt-3">
              {profile?.principal_title}
            </p>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line text-base">
              {profile?.principal_message}
            </p>
            <div className="pt-4">
              <Link
                to="/admission"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold transition"
              >
                Explore Admissions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
