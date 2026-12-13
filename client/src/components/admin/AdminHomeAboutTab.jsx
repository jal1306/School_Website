import { useEffect, useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { adminApi } from '../../api';
import { useSiteData } from '../../context/SiteContext';
import ImageUploader from './ImageUploader';

export default function AdminHomeAboutTab({ mode = 'home' }) {
  const { profile, refreshSiteData } = useSiteData();
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile) {
      setForm({
        school_name: profile.school_name || '',
        tagline: profile.tagline || '',
        short_intro: profile.short_intro || '',
        banner_title: profile.banner_title || '',
        banner_subtitle: profile.banner_subtitle || '',
        banner_image: profile.banner_image || '',
        banner_cta_text: profile.banner_cta_text || '',
        about_intro: profile.about_intro || '',
        about_history: profile.about_history || '',
        vision: profile.vision || '',
        mission: profile.mission || '',
        principal_name: profile.principal_name || '',
        principal_title: profile.principal_title || '',
        principal_photo: profile.principal_photo || '',
        principal_message: profile.principal_message || '',
      });
    }
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSavedMsg('');
    try {
      await adminApi.updateProfile(form);
      await refreshSiteData();
      setSavedMsg('Changes saved and published to the website.');
      setTimeout(() => setSavedMsg(''), 3500);
    } catch (err) {
      setError(err.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DE] pb-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0F2942]">
            {mode === 'home' ? 'Home Banner & Principal Message' : 'About School, Vision, Mission & Principal'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Updates appear immediately across the public website.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] disabled:opacity-60 text-white text-sm font-semibold transition cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {savedMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {savedMsg}
        </div>
      )}
      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
      )}

      {mode === 'home' ? (
        <div className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                School Name
              </label>
              <input
                type="text"
                value={form.school_name || ''}
                onChange={(e) => setForm({ ...form, school_name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                value={form.tagline || ''}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
          </div>

          <ImageUploader
            label="Hero Banner Image"
            value={form.banner_image}
            onChange={(url) => setForm({ ...form, banner_image: url })}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Banner Headline
              </label>
              <input
                type="text"
                value={form.banner_title || ''}
                onChange={(e) => setForm({ ...form, banner_title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Banner CTA Button Text
              </label>
              <input
                type="text"
                value={form.banner_cta_text || ''}
                onChange={(e) => setForm({ ...form, banner_cta_text: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Banner Subtitle
            </label>
            <textarea
              rows={2}
              value={form.banner_subtitle || ''}
              onChange={(e) => setForm({ ...form, banner_subtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Homepage Short Introduction
            </label>
            <textarea
              rows={3}
              value={form.short_intro || ''}
              onChange={(e) => setForm({ ...form, short_intro: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Principal Message
            </label>
            <textarea
              rows={4}
              value={form.principal_message || ''}
              onChange={(e) => setForm({ ...form, principal_message: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              About School Introduction
            </label>
            <textarea
              rows={4}
              value={form.about_intro || ''}
              onChange={(e) => setForm({ ...form, about_intro: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              School History
            </label>
            <textarea
              rows={4}
              value={form.about_history || ''}
              onChange={(e) => setForm({ ...form, about_history: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Vision
              </label>
              <textarea
                rows={4}
                value={form.vision || ''}
                onChange={(e) => setForm({ ...form, vision: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Mission
              </label>
              <textarea
                rows={4}
                value={form.mission || ''}
                onChange={(e) => setForm({ ...form, mission: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#EFE9DE] space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#0F2942]">Principal / Director Details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Principal Name
                </label>
                <input
                  type="text"
                  value={form.principal_name || ''}
                  onChange={(e) => setForm({ ...form, principal_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Designation / Title
                </label>
                <input
                  type="text"
                  value={form.principal_title || ''}
                  onChange={(e) => setForm({ ...form, principal_title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
                />
              </div>
            </div>

            <ImageUploader
              label="Principal Photo"
              value={form.principal_photo}
              onChange={(url) => setForm({ ...form, principal_photo: url })}
            />

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Principal Full Message
              </label>
              <textarea
                rows={4}
                value={form.principal_message || ''}
                onChange={(e) => setForm({ ...form, principal_message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
