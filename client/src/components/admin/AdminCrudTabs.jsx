import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { adminApi, publicApi } from '../../api';
import SmartImage from '../SmartImage';
import ImageUploader from './ImageUploader';

export function AdminAcademicsTab() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    grade_range: '',
    curriculum: '',
    methodology: '',
    description: '',
    highlightsText: '',
    sort_order: 0,
  });

  const load = async () => setItems(await publicApi.getAcademics());
  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditing(null);
    setForm({
      title: '',
      grade_range: '',
      curriculum: '',
      methodology: '',
      description: '',
      highlightsText: '',
      sort_order: items.length + 1,
    });
  };

  const startEdit = (item) => {
    setEditing(item.id);
    setForm({
      title: item.title,
      grade_range: item.grade_range,
      curriculum: item.curriculum,
      methodology: item.methodology || '',
      description: item.description || '',
      highlightsText: (item.highlights || []).join('\n'),
      sort_order: item.sort_order || 0,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      grade_range: form.grade_range,
      curriculum: form.curriculum,
      methodology: form.methodology,
      description: form.description,
      sort_order: Number(form.sort_order || 0),
      highlights: form.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    if (editing) await adminApi.updateAcademic(editing, payload);
    else await adminApi.createAcademic(payload);
    resetForm();
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this academic stage?')) return;
    await adminApi.deleteAcademic(id);
    await load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#0F2942]">
            {editing ? 'Edit Academic Program' : 'Add Academic Program'}
          </h2>
          {editing && (
            <button type="button" onClick={resetForm} className="text-xs font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 cursor-pointer">
              <X className="w-4 h-4" /> Cancel
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Wing / Stage Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            required
            placeholder="Classes (e.g., Grades III to V)"
            value={form.grade_range}
            onChange={(e) => setForm({ ...form, grade_range: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            required
            placeholder="Curriculum (e.g., CBSE Integrated)"
            value={form.curriculum}
            onChange={(e) => setForm({ ...form, curriculum: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>

        <input
          type="text"
          placeholder="Teaching Methodology"
          value={form.methodology}
          onChange={(e) => setForm({ ...form, methodology: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
        />

        <div className="grid sm:grid-cols-2 gap-3">
          <textarea
            rows={3}
            placeholder="Program Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <textarea
            rows={3}
            placeholder="Key Highlights (one per line)"
            value={form.highlightsText}
            onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>

        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold cursor-pointer">
          {editing ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {editing ? 'Update Program' : 'Add Program'}
        </button>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-[#E7E0D3] p-5 flex flex-col justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-[#1B6B58]">{item.grade_range}</span>
              <h3 className="font-serif text-lg font-bold text-[#0F2942]">{item.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{item.curriculum}</p>
              <p className="text-sm text-slate-600 mt-2 line-clamp-2">{item.description}</p>
            </div>
            <div className="flex gap-2 pt-2 border-t border-[#EFE9DE]">
              <button type="button" onClick={() => startEdit(item)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-semibold text-[#0F2942] cursor-pointer">
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button type="button" onClick={() => handleDelete(item.id)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminFacilitiesTab() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Academic Infrastructure',
    short_summary: '',
    description: '',
    image_url: '/uploads/seed/hero-campus.jpg',
    featuresText: '',
  });

  const load = async () => setItems(await publicApi.getFacilities());
  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditing(null);
    setForm({
      name: '',
      category: 'Academic Infrastructure',
      short_summary: '',
      description: '',
      image_url: '/uploads/seed/hero-campus.jpg',
      featuresText: '',
    });
  };

  const startEdit = (item) => {
    setEditing(item.id);
    setForm({
      name: item.name,
      category: item.category,
      short_summary: item.short_summary,
      description: item.description,
      image_url: item.image_url,
      featuresText: (item.features || []).join('\n'),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      category: form.category,
      short_summary: form.short_summary,
      description: form.description,
      image_url: form.image_url,
      features: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    if (editing) await adminApi.updateFacility(editing, payload);
    else await adminApi.createFacility(payload);
    resetForm();
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this facility?')) return;
    await adminApi.deleteFacility(id);
    await load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#0F2942]">
            {editing ? 'Edit Facility' : 'Add School Facility'}
          </h2>
          {editing && (
            <button type="button" onClick={resetForm} className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1 cursor-pointer">
              <X className="w-4 h-4" /> Cancel
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Facility Name (e.g., Smart Classrooms)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            placeholder="Category (e.g., Sports & Wellness)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>

        <input
          type="text"
          required
          placeholder="Short One-Line Summary"
          value={form.short_summary}
          onChange={(e) => setForm({ ...form, short_summary: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
        />

        <ImageUploader
          label="Facility Image"
          value={form.image_url}
          onChange={(url) => setForm({ ...form, image_url: url })}
        />

        <div className="grid sm:grid-cols-2 gap-3">
          <textarea
            rows={3}
            placeholder="Detailed Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <textarea
            rows={3}
            placeholder="Feature Bullets (one per line)"
            value={form.featuresText}
            onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>

        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold cursor-pointer">
          {editing ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {editing ? 'Update Facility' : 'Add Facility'}
        </button>
      </form>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-[#E7E0D3] overflow-hidden flex flex-col">
            <SmartImage src={item.image_url} alt={item.name} className="w-full h-36 object-cover" />
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase text-[#1B6B58]">{item.category}</span>
                <h3 className="font-serif text-lg font-bold text-[#0F2942]">{item.name}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.short_summary}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => startEdit(item)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-semibold text-[#0F2942] cursor-pointer">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button type="button" onClick={() => handleDelete(item.id)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminEventsTab() {
  const [events, setEvents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    event_date: new Date().toISOString().slice(0, 10),
    event_time: '09:30 AM',
    location: 'Main Campus',
    category: 'School Event',
    description: '',
    image_url: '/uploads/seed/hero-campus.jpg',
  });

  const load = async () => {
    const res = await publicApi.getEvents();
    setEvents(res.all || []);
  };
  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditing(null);
    setForm({
      title: '',
      event_date: new Date().toISOString().slice(0, 10),
      event_time: '09:30 AM',
      location: 'Main Campus',
      category: 'School Event',
      description: '',
      image_url: '/uploads/seed/hero-campus.jpg',
    });
  };

  const startEdit = (ev) => {
    setEditing(ev.id);
    setForm({
      title: ev.title,
      event_date: ev.event_date,
      event_time: ev.event_time || '',
      location: ev.location || '',
      category: ev.category || 'School Event',
      description: ev.description,
      image_url: ev.image_url,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) await adminApi.updateEvent(editing, form);
    else await adminApi.createEvent(form);
    resetForm();
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    await adminApi.deleteEvent(id);
    await load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#0F2942]">
            {editing ? 'Edit Event' : 'Add School Event'}
          </h2>
          {editing && (
            <button type="button" onClick={resetForm} className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1 cursor-pointer">
              <X className="w-4 h-4" /> Cancel
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Event Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="date"
            required
            value={form.event_date}
            onChange={(e) => setForm({ ...form, event_date: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Time (e.g., 10:00 AM)"
            value={form.event_time}
            onChange={(e) => setForm({ ...form, event_time: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            placeholder="Category (e.g., Sports, Cultural)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>

        <ImageUploader
          label="Event Image"
          value={form.image_url}
          onChange={(url) => setForm({ ...form, image_url: url })}
        />

        <textarea
          rows={3}
          required
          placeholder="Event Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
        />

        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold cursor-pointer">
          {editing ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {editing ? 'Update Event' : 'Add Event'}
        </button>
      </form>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((ev) => (
          <div key={ev.id} className="bg-white rounded-2xl border border-[#E7E0D3] overflow-hidden flex flex-col">
            <SmartImage src={ev.image_url} alt={ev.title} className="w-full h-36 object-cover" />
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#C86D2D]">{ev.event_date}</span>
                <h3 className="font-serif text-base font-bold text-[#0F2942] mt-0.5">{ev.title}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{ev.description}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => startEdit(ev)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-semibold text-[#0F2942] cursor-pointer">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button type="button" onClick={() => handleDelete(ev.id)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const ACH_CATEGORIES = [
  'Student Achievements',
  'Academic Achievements',
  'Sports Achievements',
  'Competition Winners',
  'School Awards',
];

export function AdminAchievementsTab() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    category: 'Student Achievements',
    student_name: '',
    student_class: '',
    year: '2026',
    description: '',
    image_url: '/uploads/seed/achievement-award.jpg',
  });

  const load = async () => setItems(await publicApi.getAchievements());
  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditing(null);
    setForm({
      title: '',
      category: 'Student Achievements',
      student_name: '',
      student_class: '',
      year: '2026',
      description: '',
      image_url: '/uploads/seed/achievement-award.jpg',
    });
  };

  const startEdit = (item) => {
    setEditing(item.id);
    setForm({
      title: item.title,
      category: item.category,
      student_name: item.student_name || '',
      student_class: item.student_class || '',
      year: item.year,
      description: item.description,
      image_url: item.image_url,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) await adminApi.updateAchievement(editing, form);
    else await adminApi.createAchievement(form);
    resetForm();
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this achievement?')) return;
    await adminApi.deleteAchievement(id);
    await load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-bold text-[#0F2942]">
            {editing ? 'Edit Achievement' : 'Add Achievement'}
          </h2>
          {editing && (
            <button type="button" onClick={resetForm} className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1 cursor-pointer">
              <X className="w-4 h-4" /> Cancel
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Achievement Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          >
            {ACH_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Student / Team Name (optional)"
            value={form.student_name}
            onChange={(e) => setForm({ ...form, student_name: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            placeholder="Class / Grade (optional)"
            value={form.student_class}
            onChange={(e) => setForm({ ...form, student_class: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            required
            placeholder="Year (e.g., 2026)"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
        </div>

        <ImageUploader
          label="Achievement Image"
          value={form.image_url}
          onChange={(url) => setForm({ ...form, image_url: url })}
        />

        <textarea
          rows={3}
          required
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
        />

        <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold cursor-pointer">
          {editing ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {editing ? 'Update Achievement' : 'Add Achievement'}
        </button>
      </form>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-[#E7E0D3] overflow-hidden flex flex-col">
            <SmartImage src={item.image_url} alt={item.title} className="w-full h-36 object-cover" />
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#1B6B58]">{item.category}</span>
                  <span className="text-[#C86D2D]">{item.year}</span>
                </div>
                <h3 className="font-serif text-base font-bold text-[#0F2942] mt-1">{item.title}</h3>
                {item.student_name && <p className="text-xs text-slate-500 mt-0.5">{item.student_name}</p>}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => startEdit(item)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-semibold text-[#0F2942] cursor-pointer">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button type="button" onClick={() => handleDelete(item.id)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
