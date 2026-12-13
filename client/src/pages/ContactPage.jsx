import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Twitter,
} from 'lucide-react';
import { publicApi } from '../api';
import { useSiteData } from '../context/SiteContext';
import PageHeader from '../components/PageHeader';

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' };

export default function ContactPage() {
  const { contact } = useSiteData();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const socialLinks = [
    { href: contact?.facebook_url, icon: Facebook, label: 'Facebook' },
    { href: contact?.instagram_url, icon: Instagram, label: 'Instagram' },
    { href: contact?.youtube_url, icon: Youtube, label: 'YouTube' },
    { href: contact?.linkedin_url, icon: Linkedin, label: 'LinkedIn' },
    { href: contact?.twitter_url, icon: Twitter, label: 'Twitter' },
  ].filter((s) => s.href);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await publicApi.submitContact(form);
      setSuccess(true);
      setForm(initialForm);
    } catch (err) {
      setError(err.message || 'Could not send message. Please verify your details.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="We welcome parents and visitors to reach out by phone, email, or in person during school office hours."
        breadcrumb="Contact"
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-[#E7E0D3] p-8 space-y-6 shadow-xs">
              <h2 className="font-serif text-2xl font-bold text-[#0F2942]">
                School Office & Location
              </h2>

              <div className="space-y-5 text-sm text-slate-600">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-[#C86D2D] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0F2942]">Address</div>
                    <p className="mt-0.5 leading-relaxed">{contact?.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-[#C86D2D] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0F2942]">Phone Numbers</div>
                    <p className="mt-0.5">{contact?.phone}</p>
                    {contact?.alt_phone && <p>{contact.alt_phone}</p>}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-[#C86D2D] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0F2942]">Email</div>
                    <p className="mt-0.5">{contact?.email}</p>
                    {contact?.admissions_email && <p>{contact.admissions_email}</p>}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-[#C86D2D] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0F2942]">Office Timings</div>
                    <p className="mt-0.5">{contact?.office_timings}</p>
                  </div>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="pt-5 border-t border-[#EFE9DE]">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Follow Us
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF8F4] hover:bg-[#0F2942] border border-[#E7E0D3] text-xs font-semibold text-[#0F2942] hover:text-white transition"
                        >
                          <Icon className="w-4 h-4" />
                          {social.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E7E0D3] p-8 sm:p-10 shadow-xs">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942] mb-2">
              Send Us a Message
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Have a general query, feedback, or request? Fill out the form below and our office team will get back to you.
            </p>

            {success ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#1B6B58]/15 text-[#1B6B58] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0F2942]">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you for contacting us. Our administrative staff has received your message and will respond during school hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5B] transition cursor-pointer"
                >
                  Send Another Message
                </button>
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
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name"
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
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="e.g., Campus Visit / Transport Query"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] focus:bg-white focus:outline-none focus:border-[#0F2942] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] disabled:opacity-60 text-white font-semibold shadow-sm transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Map */}
        <div className="rounded-3xl overflow-hidden border border-[#E7E0D3] shadow-xs bg-slate-100 h-[400px]">
          {contact?.google_map_embed_url && (
            <iframe
              title="School Campus Map"
              src={contact.google_map_embed_url}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
      </section>
    </div>
  );
}
