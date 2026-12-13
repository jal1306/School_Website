import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  Info,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { publicApi } from '../api';
import { useSiteData } from '../context/SiteContext';
import PageHeader from '../components/PageHeader';

const initialForm = {
  parent_name: '',
  student_name: '',
  dob: '',
  applying_class: '',
  mobile: '',
  email: '',
  message: '',
};

export default function AdmissionPage() {
  const { profile } = useSiteData();
  const info = profile?.admissions_info || {};
  const availableClasses = info.available_classes || [
    'Nursery',
    'LKG',
    'UKG',
    'Grade I',
    'Grade II',
    'Grade III',
    'Grade IV',
    'Grade V',
    'Grade VI',
    'Grade VII',
    'Grade VIII',
    'Grade IX',
    'Grade XI (Science / Commerce / Humanities)',
  ];

  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await publicApi.submitAdmission(form);
      setSubmittedRecord(res.enquiry);
      setForm(initialForm);
    } catch (err) {
      setError(err.message || 'Unable to submit enquiry. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title={`Admissions ${info.academic_year || '2027–28'}`}
        subtitle="Clear, parent-friendly admission steps, age eligibility, required documents, and an easy online enquiry form."
        breadcrumb="Admissions"
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. Admission Process Steps */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
            Step-by-Step Roadmap
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#0F2942] mb-8">
            Admission Process
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(info.process_steps || []).map((st, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#E7E0D3] p-6 shadow-xs relative"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0F2942] text-amber-300 font-serif font-bold flex items-center justify-center mb-4">
                  {st.step}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#0F2942]">{st.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{st.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Available Classes & Eligibility */}
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E7E0D3] p-7 sm:p-8">
            <div className="flex items-center gap-2 text-[#0F2942] font-serif text-2xl font-bold mb-4">
              <GraduationCap className="w-6 h-6 text-[#C86D2D]" />
              Available Classes
            </div>
            <p className="text-sm text-slate-600 mb-5">
              Admissions are open across the following grades for {info.academic_year || '2027–28'}:
            </p>
            <div className="flex flex-wrap gap-2">
              {availableClasses.map((cls) => (
                <span
                  key={cls}
                  className="px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-sm font-semibold text-[#0F2942]"
                >
                  {cls}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E7E0D3] p-7 sm:p-8">
            <div className="flex items-center gap-2 text-[#0F2942] font-serif text-2xl font-bold mb-5">
              <ClipboardList className="w-6 h-6 text-[#1B6B58]" />
              Age & Academic Eligibility
            </div>
            <div className="divide-y divide-[#EFE9DE]">
              {(info.eligibility || []).map((row, idx) => (
                <div key={idx} className="py-3.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                  <div className="sm:w-40 font-bold text-sm text-[#0F2942] shrink-0">
                    {row.stage}
                  </div>
                  <div className="text-sm text-slate-600">{row.criteria}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Required Documents & Important Dates */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-[#E7E0D3] p-7 sm:p-8">
            <div className="flex items-center gap-2 text-[#0F2942] font-serif text-2xl font-bold mb-5">
              <FileText className="w-6 h-6 text-[#C86D2D]" />
              Required Documents
            </div>
            <ul className="space-y-3">
              {(info.required_documents || []).map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#1B6B58] shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl border border-[#E7E0D3] p-7 sm:p-8">
            <div className="flex items-center gap-2 text-[#0F2942] font-serif text-2xl font-bold mb-5">
              <Calendar className="w-6 h-6 text-[#C86D2D]" />
              Important Dates
            </div>
            <div className="divide-y divide-[#EFE9DE]">
              {(info.important_dates || []).map((d, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-700">{d.event}</span>
                  <span className="px-3 py-1 rounded-full bg-[#F2ECE1] text-[#0F2942] font-bold text-xs shrink-0">
                    {d.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Admission Instructions */}
        {(info.instructions || []).length > 0 && (
          <div className="bg-[#F2ECE1] rounded-3xl border border-[#E7E0D3] p-7 sm:p-8">
            <div className="flex items-center gap-2 text-[#0F2942] font-serif text-xl font-bold mb-4">
              <Info className="w-5 h-5 text-[#C86D2D]" />
              Admission Instructions for Parents
            </div>
            <ul className="grid sm:grid-cols-2 gap-3">
              {info.instructions.map((ins, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C86D2D] mt-2 shrink-0" />
                  <span>{ins}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 5. Admission Enquiry Form */}
        <div
          id="enquiry-form"
          className="scroll-mt-24 bg-white rounded-3xl border border-[#E7E0D3] shadow-lg overflow-hidden grid lg:grid-cols-12"
        >
          <div className="lg:col-span-5 bg-[#0F2942] text-white p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Online Enquiry Form
              </span>
              <h2 className="font-serif text-3xl font-bold">
                Admission Enquiry
              </h2>
              <p className="text-slate-200 text-sm leading-relaxed">
                Complete this short form to register your child’s admission interest. Our Admissions Counsellor will contact you within 24 working hours to share fee details and schedule a guided campus tour.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/15 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Your family’s details are kept strictly confidential.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Instant enquiry reference ID generated upon submission.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10">
            {submittedRecord ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#1B6B58]/15 text-[#1B6B58] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942]">
                  Admission Enquiry Received!
                </h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                  Thank you, <span className="font-semibold text-[#0F2942]">{submittedRecord.parent_name}</span>. Your admission enquiry for{' '}
                  <span className="font-semibold text-[#0F2942]">{submittedRecord.student_name}</span> ({submittedRecord.applying_class}) has been recorded.
                </p>
                <div className="inline-block px-5 py-3 rounded-2xl bg-[#FAF8F4] border border-[#E7E0D3]">
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Enquiry Reference ID
                  </div>
                  <div className="font-mono text-lg font-bold text-[#C86D2D] mt-0.5">
                    {submittedRecord.reference_code}
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  Our Admissions Office will reach out to you on {submittedRecord.mobile} or {submittedRecord.email}.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-6 py-2.5 rounded-xl bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5B] transition cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Parent / Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.parent_name}
                      onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
                      placeholder="e.g., Priya Nair"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.student_name}
                      onChange={(e) => setForm({ ...form, student_name: e.target.value })}
                      placeholder="e.g., Rohan Nair"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={form.dob}
                      onChange={(e) => setForm({ ...form, dob: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Class Applying For *
                    </label>
                    <select
                      required
                      value={form.applying_class}
                      onChange={(e) => setForm({ ...form, applying_class: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    >
                      <option value="">Select Class</option>
                      {availableClasses.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Message / Questions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Preferred campus visit date, school transport route, or any specific questions..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] disabled:opacity-60 text-white font-semibold shadow-sm transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
