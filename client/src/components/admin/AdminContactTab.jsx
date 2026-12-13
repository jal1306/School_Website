import { useEffect, useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { adminApi } from '../../api';
import { useSiteData } from '../../context/SiteContext';

export default function AdminContactTab() {
  const { contact, refreshSiteData } = useSiteData();
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (contact) {
      setForm({
        address: contact.address || '',
        phone: contact.phone || '',
        alt_phone: contact.alt_phone || '',
        email: contact.email || '',
        admissions_email: contact.admissions_email || '',
        office_timings: contact.office_timings || '',
        google_map_embed_url: contact.google_map_embed_url || '',
        facebook_url: contact.facebook_url || '',
        instagram_url: contact.instagram_url || '',
        youtube_url: contact.youtube_url || '',
        linkedin_url: contact.linkedin_url || '',
        twitter_url: contact.twitter_url || '',
      });
    }
  }, [contact]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await adminApi.updateContact(form);
      await refreshSiteData();
      setSaved(true);
      setTimeout(() => setSaved(false), 3500);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DE] pb-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#0F2942]">
            School Contact Details & Map
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Displayed on the Homepage, Contact Us page, and Footer.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Contact Details'}
        </button>
      </div>

      {saved && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> Contact details updated successfully.
        </div>
      )}

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          School Address
        </label>
        <input
          type="text"
          value={form.address || ''}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Primary Phone
          </label>
          <input
            type="text"
            value={form.phone || ''}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Secondary Phone
          </label>
          <input
            type="text"
            value={form.alt_phone || ''}
            onChange={(e) => setForm({ ...form, alt_phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            General Email
          </label>
          <input
            type="email"
            value={form.email || ''}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Admissions Email
          </label>
          <input
            type="email"
            value={form.admissions_email || ''}
            onChange={(e) => setForm({ ...form, admissions_email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Office Timings
        </label>
        <input
          type="text"
          value={form.office_timings || ''}
          onChange={(e) => setForm({ ...form, office_timings: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          Google Map Embed URL
        </label>
        <input
          type="text"
          value={form.google_map_embed_url || ''}
          onChange={(e) => setForm({ ...form, google_map_embed_url: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
        />
      </div>

      <div className="pt-3 border-t border-[#EFE9DE]">
        <h3 className="font-serif text-lg font-bold text-[#0F2942] mb-3">Social Media Links</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            ['facebook_url', 'Facebook URL'],
            ['instagram_url', 'Instagram URL'],
            ['youtube_url', 'YouTube URL'],
            ['linkedin_url', 'LinkedIn URL'],
            ['twitter_url', 'X / Twitter URL'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
              <input
                type="text"
                value={form[key] || ''}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
