import { useEffect, useState } from 'react';
import { Trash2, Mail, Phone, Calendar, CheckCircle2 } from 'lucide-react';
import { adminApi } from '../../api';

const ADMISSION_STATUSES = [
  'New',
  'Contacted',
  'Campus Visit Scheduled',
  'Enrolled',
  'Closed',
];

export function AdminAdmissionEnquiriesTab({ onUpdated }) {
  const [enquiries, setEnquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [notesDraft, setNotesDraft] = useState({});

  const load = async () => {
    const data = await adminApi.getAdmissionEnquiries();
    setEnquiries(data);
    const notes = {};
    data.forEach((d) => {
      notes[d.id] = d.admin_notes || '';
    });
    setNotesDraft(notes);
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatusChange = async (id, status) => {
    await adminApi.updateAdmissionEnquiry(id, { status, admin_notes: notesDraft[id] });
    await load();
    onUpdated?.();
  };

  const handleSaveNotes = async (id) => {
    await adminApi.updateAdmissionEnquiry(id, { admin_notes: notesDraft[id] });
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this admission enquiry?')) return;
    await adminApi.deleteAdmissionEnquiry(id);
    await load();
    onUpdated?.();
  };

  const visible =
    statusFilter === 'All' ? enquiries : enquiries.filter((e) => e.status === statusFilter);

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-[#E7E0D3] p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#0F2942]">Admission Enquiries</h2>
          <p className="text-xs text-slate-500">
            Review parent & student enquiries and track follow-up status.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['All', ...ADMISSION_STATUSES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                statusFilter === s
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-[#FAF8F4] border border-[#E7E0D3] text-slate-600'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E7E0D3] p-8 text-center text-slate-500 text-sm">
          No admission enquiries matching this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((enq) => (
            <div key={enq.id} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] text-[#C86D2D]">
                      {enq.reference_code}
                    </span>
                    <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Enquired: {enq.created_at?.slice(0, 10)}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-bold text-[#0F2942]">
                    Student: {enq.student_name} — <span className="text-[#1B6B58]">{enq.applying_class}</span>
                  </h3>
                  <p className="text-sm text-slate-600">
                    Parent: <span className="font-semibold text-[#0F2942]">{enq.parent_name}</span> • DOB: {enq.dob}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={enq.status}
                    onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                    className="px-3 py-2 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-xs font-bold text-[#0F2942]"
                  >
                    {ADMISSION_STATUSES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(enq.id)}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#C86D2D]" /> {enq.mobile}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#C86D2D]" /> {enq.email}
                </span>
              </div>

              {enq.message && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F4] text-sm text-slate-700 border border-[#EFE9DE]">
                  “{enq.message}”
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Staff notes (e.g., Scheduled campus tour on Saturday)..."
                  value={notesDraft[enq.id] ?? ''}
                  onChange={(e) => setNotesDraft({ ...notesDraft, [enq.id]: e.target.value })}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleSaveNotes(enq.id)}
                  className="px-4 py-2 rounded-xl bg-[#0F2942] text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  Save Note
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminContactEnquiriesTab({ onUpdated }) {
  const [items, setItems] = useState([]);

  const load = async () => setItems(await adminApi.getContactEnquiries());
  useEffect(() => {
    load();
  }, []);

  const toggleStatus = async (item) => {
    const next = item.status === 'Resolved' ? 'Unread' : 'Resolved';
    await adminApi.updateContactEnquiry(item.id, { status: next });
    await load();
    onUpdated?.();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact submission?')) return;
    await adminApi.deleteContactEnquiry(id);
    await load();
    onUpdated?.();
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-[#E7E0D3] p-5">
        <h2 className="font-serif text-xl font-bold text-[#0F2942]">Contact Form Submissions</h2>
        <p className="text-xs text-slate-500">
          Messages submitted via the public Contact Us page.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E7E0D3] p-8 text-center text-slate-500 text-sm">
          No contact messages received yet.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-1 ${
                      item.status === 'Resolved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.status}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0F2942]">{item.subject}</h3>
                  <p className="text-xs text-slate-500">
                    From <span className="font-semibold text-[#0F2942]">{item.name}</span> • {item.email} • {item.phone} • {item.created_at?.slice(0, 10)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => toggleStatus(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-semibold text-[#0F2942] cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1B6B58]" />
                    {item.status === 'Resolved' ? 'Mark Unread' : 'Mark Resolved'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl bg-red-50 text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-700 bg-[#FAF8F4] p-3.5 rounded-xl border border-[#EFE9DE]">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
