import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  Info,
  BookOpen,
  Building2,
  Calendar,
  Images,
  Trophy,
  ClipboardList,
  MessageSquare,
  PhoneCall,
  LogOut,
  ExternalLink,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';
import { adminApi, getAuthToken, setAuthToken } from '../../api';
import AdminHomeAboutTab from '../../components/admin/AdminHomeAboutTab';
import AdminGalleryTab from '../../components/admin/AdminGalleryTab';
import AdminContactTab from '../../components/admin/AdminContactTab';
import {
  AdminAcademicsTab,
  AdminFacilitiesTab,
  AdminEventsTab,
  AdminAchievementsTab,
} from '../../components/admin/AdminCrudTabs';
import {
  AdminAdmissionEnquiriesTab,
  AdminContactEnquiriesTab,
} from '../../components/admin/AdminEnquiriesTabs';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [tab, setTab] = useState('overview');
  const [dashboard, setDashboard] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const loadDashboard = useCallback(async () => {
    try {
      const data = await adminApi.dashboard();
      setDashboard(data);
    } catch {
      setAuthToken(null);
      navigate('/admin/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/admin/login');
      return;
    }
    adminApi
      .me()
      .then((res) => {
        setAdmin(res.admin);
        loadDashboard();
      })
      .catch(() => {
        setAuthToken(null);
        navigate('/admin/login');
      });
  }, [navigate, loadDashboard]);

  const handleLogout = () => {
    setAuthToken(null);
    navigate('/admin/login');
  };

  if (!admin) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex items-center justify-center text-slate-500 text-sm">
        Verifying admin session...
      </div>
    );
  }

  const stats = dashboard?.stats || {};

  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'home', label: 'Home & Banner', icon: Home },
    { id: 'about', label: 'About & Principal', icon: Info },
    { id: 'academics', label: 'Academics', icon: BookOpen },
    { id: 'facilities', label: 'Facilities', icon: Building2 },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'gallery', label: 'Gallery & Albums', icon: Images },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    {
      id: 'admissions',
      label: 'Admission Enquiries',
      icon: ClipboardList,
      badge: stats.newAdmissionEnquiries || 0,
    },
    {
      id: 'contacts',
      label: 'Contact Enquiries',
      icon: MessageSquare,
      badge: stats.unreadContactEnquiries || 0,
    },
    { id: 'contact-settings', label: 'School Contact & Map', icon: PhoneCall },
  ];

  const selectTab = (id) => {
    setTab(id);
    setSidebarOpen(false);
    if (id === 'overview') loadDashboard();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col lg:flex-row">
      {/* Mobile Admin Topbar */}
      <div className="lg:hidden bg-[#091929] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-6 h-6 text-amber-300" />
          <span className="font-serif font-bold text-base">School Admin Panel</span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen((p) => !p)}
          className="p-2 rounded-lg bg-white/10"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'block' : 'hidden'
        } lg:block w-full lg:w-72 bg-[#091929] text-slate-200 shrink-0 flex flex-col justify-between border-r border-white/10`}
      >
        <div className="p-5 space-y-6">
          <div className="hidden lg:flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="w-10 h-10 rounded-xl bg-amber-400/15 text-amber-300 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif font-bold text-white leading-tight">School CMS</div>
              <div className="text-[11px] text-amber-300">{admin.name}</div>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-[#C86D2D] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-300 text-[#091929] text-[11px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition"
          >
            <ExternalLink className="w-4 h-4" />
            View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-200 text-xs font-semibold transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">
        {tab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-bold text-[#0F2942]">
                Welcome back, {admin.name}
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Manage school pages, campus photos, events, and incoming parent enquiries from one place.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Admission Enquiries', value: stats.admissionEnquiries ?? 0, sub: `${stats.newAdmissionEnquiries ?? 0} New`, target: 'admissions' },
                { label: 'Contact Messages', value: stats.contactEnquiries ?? 0, sub: `${stats.unreadContactEnquiries ?? 0} Unread`, target: 'contacts' },
                { label: 'Gallery Photos', value: stats.galleryImages ?? 0, sub: `${stats.albums ?? 0} Albums`, target: 'gallery' },
                { label: 'Events & Honours', value: (stats.events ?? 0) + (stats.achievements ?? 0), sub: `${stats.facilities ?? 0} Facilities`, target: 'events' },
              ].map((card) => (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => selectTab(card.target)}
                  className="text-left bg-white rounded-2xl border border-[#E7E0D3] p-5 hover:border-[#C86D2D] transition cursor-pointer shadow-xs"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {card.label}
                  </div>
                  <div className="mt-2 font-serif text-3xl font-bold text-[#0F2942]">
                    {card.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#C86D2D]">{card.sub}</div>
                </button>
              ))}
            </div>

            {/* Recent Admission Enquiries */}
            <div className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-[#0F2942]">
                  Latest Admission Enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => selectTab('admissions')}
                  className="text-xs font-semibold text-[#C86D2D] hover:underline cursor-pointer"
                >
                  View All
                </button>
              </div>
              <div className="divide-y divide-[#EFE9DE]">
                {(dashboard?.recentAdmissions || []).map((enq) => (
                  <div key={enq.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div>
                      <span className="font-semibold text-[#0F2942]">{enq.student_name}</span>{' '}
                      <span className="text-slate-500">({enq.applying_class})</span>
                      <div className="text-xs text-slate-500">
                        Parent: {enq.parent_name} • {enq.mobile}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-bold text-[#1B6B58]">
                      {enq.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'home' && <AdminHomeAboutTab mode="home" />}
        {tab === 'about' && <AdminHomeAboutTab mode="about" />}
        {tab === 'academics' && <AdminAcademicsTab />}
        {tab === 'facilities' && <AdminFacilitiesTab />}
        {tab === 'events' && <AdminEventsTab />}
        {tab === 'gallery' && <AdminGalleryTab />}
        {tab === 'achievements' && <AdminAchievementsTab />}
        {tab === 'admissions' && <AdminAdmissionEnquiriesTab onUpdated={loadDashboard} />}
        {tab === 'contacts' && <AdminContactEnquiriesTab onUpdated={loadDashboard} />}
        {tab === 'contact-settings' && <AdminContactTab />}
      </main>
    </div>
  );
}
