import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Images,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { publicApi } from '../api';
import { useSiteData } from '../context/SiteContext';
import SmartImage from '../components/SmartImage';

export default function HomePage() {
  const { profile, contact } = useSiteData();
  const [academics, setAcademics] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [events, setEvents] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);

  useEffect(() => {
    Promise.all([
      publicApi.getAcademics().catch(() => []),
      publicApi.getFacilities().catch(() => []),
      publicApi.getEvents().catch(() => ({ upcoming: [], all: [] })),
      publicApi.getAchievements().catch(() => []),
      publicApi.getGallery().catch(() => ({ images: [] })),
    ]).then(([acad, fac, ev, ach, gal]) => {
      setAcademics(acad.slice(0, 4));
      setFacilities(fac.slice(0, 6));
      const mergedEvents = ev.upcoming?.length ? [...ev.upcoming, ...(ev.previous || [])] : ev.all || [];
      setEvents(mergedEvents.slice(0, 3));
      setAchievements(ach.slice(0, 3));
      setGalleryImages((gal.images || []).slice(0, 6));
    });
  }, []);

  const stats = profile?.stats?.length
    ? profile.stats
    : [
        { label: 'Years of Excellence', value: '22+', detail: 'Established in 2004' },
        { label: 'Board Pass Record', value: '100%', detail: 'CBSE & Senior Tracks' },
        { label: 'Student-Faculty Ratio', value: '12:1', detail: 'Personalised Mentorship' },
        { label: 'Green Eco Campus', value: '14 Acres', detail: 'Solar-Powered & Wi-Fi' },
      ];

  return (
    <div>
      {/* 1. Hero / Banner Section */}
      <section className="relative min-h-[600px] lg:min-h-[660px] flex items-center bg-[#091929] text-white overflow-hidden">
        <SmartImage
          src={profile?.banner_image || '/uploads/seed/hero-campus.jpg'}
          alt={profile?.school_name || 'School Campus'}
          className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091929] via-[#091929]/85 to-[#091929]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-300/30 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              {profile?.tagline || 'Rooted in Values, Ready for the World'}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
              {profile?.banner_title || 'Where Curiosity Meets Purpose & Character'}
            </h1>

            <p className="mt-5 text-base sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
              {profile?.banner_subtitle ||
                'Admissions Open for Academic Year 2027–28 (Nursery to Grade XII). Empowering learners with NEP-aligned foundational rigour, STEM innovation, and compassionate leadership.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/admission#enquiry-form"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white font-semibold shadow-lg transition"
              >
                {profile?.banner_cta_text || 'Apply for Admission'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold transition"
              >
                Explore Our School
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short Introduction & Trust Stats Strip */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-[#E7E0D3] p-6 sm:p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-[#EFE9DE]">
            {stats.map((stat, idx) => (
              <div key={idx} className="pt-3 sm:pt-0 lg:pl-6 first:pl-0">
                <div className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942]">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#C86D2D]">{stat.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About School & Short Introduction */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
              Welcome to {profile?.school_name || 'Nalanda Horizon'}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2942] leading-tight">
              A Learning Sanctuary Built for Academic Excellence & Joyful Growth
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {profile?.short_intro}
            </p>
            <p className="text-slate-600 leading-relaxed">
              {profile?.about_intro}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#E7E0D3]">
                <div className="flex items-center gap-2 text-[#0F2942] font-semibold text-sm">
                  <Compass className="w-4 h-4 text-[#C86D2D]" />
                  Our Vision
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-3">
                  {profile?.vision}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E7E0D3]">
                <div className="flex items-center gap-2 text-[#0F2942] font-semibold text-sm">
                  <Users className="w-4 h-4 text-[#1B6B58]" />
                  Holistic Mentorship
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                  Dedicated faculty mentors guiding academics, sports, arts, and character every day.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2942] hover:text-[#C86D2D] transition"
              >
                Read Our Story, History & Mission
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#E7E0D3]">
              <SmartImage
                src="/uploads/seed/school-library.jpg"
                alt="Students learning in our school library"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#091929]/90 backdrop-blur-md text-white p-5 rounded-2xl border border-white/10">
                <div className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                  CBSE Affiliated • Nursery to Grade XII
                </div>
                <div className="mt-1 text-sm text-slate-200">
                  Experiential classrooms, robotics labs, lush athletic grounds, and compassionate care.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Principal / Director Message */}
      <section className="py-16 sm:py-20 bg-[#F2ECE1] border-y border-[#E7E0D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-md border border-[#E7E0D3] overflow-hidden grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 h-full">
              <SmartImage
                src={profile?.principal_photo || '/uploads/seed/principal-portrait.jpg'}
                alt={profile?.principal_name || 'Principal'}
                fallbackSrc="/uploads/seed/principal-portrait.jpg"
                className="w-full h-80 lg:h-full min-h-[340px] object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
                From the Principal’s Desk
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942]">
                “Education is the art of learning how to question thoughtfully and lead kindly.”
              </h2>
              <p className="text-slate-600 leading-relaxed line-clamp-5">
                {profile?.principal_message}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE9DE]">
                <div>
                  <div className="font-serif text-lg font-bold text-[#0F2942]">
                    {profile?.principal_name || 'Dr. Meenakshi Deshmukh'}
                  </div>
                  <div className="text-sm text-slate-500">
                    {profile?.principal_title || 'Principal & Academic Director'}
                  </div>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D2D] hover:underline"
                >
                  Read Full Message
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Academics Overview */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
              Academic Excellence
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2942]">
              Structured Learning Across Every Stage
            </h2>
          </div>
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2942] hover:text-[#C86D2D]"
          >
            Explore Full Curriculum
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {academics.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E7E0D3] p-6 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-[#0F2942] flex items-center justify-center mb-4">
                  <BookOpen className="w-5 h-5 text-[#C86D2D]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1B6B58]">
                  {item.grade_range}
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#0F2942]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-slate-500">{item.curriculum}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>
              <Link
                to="/academics"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:text-[#C86D2D]"
              >
                View Methodology <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Campus Facilities */}
      <section className="py-16 sm:py-24 bg-[#091929] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                World-Class Infrastructure
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
                Facilities Designed for Modern Discovery
              </h2>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
            >
              View All Facilities
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((fac) => (
              <div
                key={fac.id}
                className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-amber-400/40 transition flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <SmartImage
                    src={fac.image_url}
                    alt={fac.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#091929]/80 backdrop-blur-sm text-[11px] font-semibold text-amber-300">
                    {fac.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">{fac.name}</h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed line-clamp-2">
                      {fac.short_summary}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Latest Events & 8. Achievements */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Latest Events */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
                Campus Calendar
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2942]">
                Latest & Upcoming Events
              </h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2942] hover:text-[#C86D2D]"
            >
              All School Events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-2xl border border-[#E7E0D3] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-48">
                  <SmartImage
                    src={ev.image_url}
                    alt={ev.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-white/95 text-[#0F2942] text-xs font-bold shadow-sm inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C86D2D]" />
                    {ev.event_date}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1B6B58]">
                    {ev.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#0F2942] leading-snug">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3 flex-1">
                    {ev.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
                Pride of Nalanda Horizon
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2942]">
                Student & Institutional Achievements
              </h2>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2942] hover:text-[#C86D2D]"
            >
              Explore All Honours <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="bg-white rounded-2xl border border-[#E7E0D3] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-48">
                  <SmartImage
                    src={ach.image_url}
                    alt={ach.title}
                    fallbackSrc="/uploads/seed/achievement-award.jpg"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#C86D2D] text-white text-xs font-bold">
                    {ach.year}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1B6B58]">
                    <Award className="w-4 h-4" />
                    {ach.category}
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-bold text-[#0F2942]">
                    {ach.title}
                  </h3>
                  {ach.student_name && (
                    <p className="mt-1 text-xs font-semibold text-slate-500">
                      {ach.student_name} {ach.student_class ? `• ${ach.student_class}` : ''}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-slate-600 line-clamp-3">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Gallery Preview */}
      <section className="py-16 sm:py-20 bg-[#F2ECE1] border-y border-[#E7E0D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
                Campus Life in Frames
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0F2942]">
                Photo Gallery Preview
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5B] transition"
            >
              <Images className="w-4 h-4" />
              Open Full Gallery
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <Link
                key={img.id}
                to="/gallery"
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 border border-[#E7E0D3]"
              >
                <SmartImage
                  src={img.image_url}
                  alt={img.title || 'Campus moment'}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091929]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                  <span className="text-white text-sm font-semibold">{img.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Admission Enquiry CTA */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#0F2942] to-[#1B6B58] text-white p-8 sm:p-14 overflow-hidden shadow-xl">
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                Admissions Open 2027–28
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                Begin Your Child’s Journey at {profile?.school_name || 'Nalanda Horizon'}
              </h2>
              <p className="text-slate-200 text-base sm:text-lg max-w-2xl">
                Applications are open from Nursery to Grade XII. Book a personalised campus walkthrough or submit an online admission enquiry in under two minutes.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-sm text-amber-200">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Guided Campus Tours
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Transparent Admission Steps
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Fast Counsellor Callback
                </span>
              </div>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <Link
                to="/admission#enquiry-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white font-semibold shadow-lg transition text-center"
              >
                Submit Admission Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/admission"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold transition text-center"
              >
                View Eligibility & Dates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Contact Information & 12. Google Map */}
      <section className="pb-16 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E7E0D3] p-8 shadow-xs flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
                  Visit Our Campus
                </span>
                <h2 className="mt-1 font-serif text-3xl font-bold text-[#0F2942]">
                  Contact Information
                </h2>
              </div>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C86D2D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0F2942]">School Address</div>
                    <div>{contact?.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C86D2D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0F2942]">Admissions & Front Desk</div>
                    <div>{contact?.phone} {contact?.alt_phone ? ` / ${contact.alt_phone}` : ''}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C86D2D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0F2942]">Email Us</div>
                    <div>{contact?.email}</div>
                    {contact?.admissions_email && <div>{contact.admissions_email}</div>}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C86D2D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0F2942]">Office Timings</div>
                    <div>{contact?.office_timings}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EFE9DE]">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F2942] hover:bg-[#173A5B] text-white text-sm font-semibold transition"
              >
                Send Us a Message
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#E7E0D3] shadow-xs min-h-[340px] bg-slate-100">
            {contact?.google_map_embed_url && (
              <iframe
                title="School Location Map"
                src={contact.google_map_embed_url}
                className="w-full h-full min-h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
