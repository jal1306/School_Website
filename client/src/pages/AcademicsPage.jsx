import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Layers, Lightbulb, ArrowRight } from 'lucide-react';
import { publicApi } from '../api';
import PageHeader from '../components/PageHeader';

export default function AcademicsPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicApi
      .getAcademics()
      .then(setPrograms)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        title="Academics & Curriculum"
        subtitle="An inquiry-driven K–12 curriculum blending conceptual mastery, experiential STEM labs, languages, and personal mentorship from Nursery to Grade XII."
        breadcrumb="Academics"
      />

      {/* Teaching Methodology Pillars */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-[#E7E0D3] p-7">
            <BookOpen className="w-7 h-7 text-[#C86D2D] mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#0F2942]">
              Concept-First Curriculum
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Aligned with NEP 2020 and CBSE frameworks, focusing on deep comprehension and real-world application rather than rote memorisation.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#E7E0D3] p-7">
            <Lightbulb className="w-7 h-7 text-[#1B6B58] mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#0F2942]">
              Experiential Pedagogy
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Project-based STEAM studios, Socratic classroom dialogues, interdisciplinary research weeks, and field explorations.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[#E7E0D3] p-7">
            <Layers className="w-7 h-7 text-[#0F2942] mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#0F2942]">
              Continuous Mentorship
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Formative portfolios, personalised remediation & enrichment tracks, Olympiad prep, and senior career counselling.
            </p>
          </div>
        </div>
      </section>

      {/* Academic Wings & Classes */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C86D2D]">
            Classes & Standards Available
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-[#0F2942]">
            Academic Wings (Nursery to Grade XII)
          </h2>
        </div>

        {loading ? (
          <div className="text-slate-500 py-10">Loading academic programs...</div>
        ) : (
          <div className="space-y-6">
            {programs.map((prog, index) => (
              <div
                key={prog.id}
                className="bg-white rounded-3xl border border-[#E7E0D3] p-7 sm:p-10 shadow-xs grid lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#0F2942] text-white text-xs font-bold">
                      Stage 0{index + 1}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F2ECE1] text-[#C86D2D] text-xs font-bold">
                      {prog.grade_range}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942]">
                    {prog.title}
                  </h3>

                  <div className="text-sm font-semibold text-[#1B6B58]">
                    Curriculum: {prog.curriculum}
                  </div>

                  <p className="text-slate-600 leading-relaxed">{prog.description}</p>

                  {prog.methodology && (
                    <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-sm text-slate-700">
                      <span className="font-bold text-[#0F2942]">Teaching Methodology: </span>
                      {prog.methodology}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 bg-[#FAF8F4] rounded-2xl p-6 border border-[#E7E0D3]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F2942] mb-4">
                    Key Academic Highlights
                  </h4>
                  <ul className="space-y-3">
                    {(prog.highlights || []).map((hl, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#1B6B58] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 bg-[#0F2942] text-white rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl font-bold">
              Have questions about class placement or stream options?
            </h3>
            <p className="mt-1 text-slate-300 text-sm">
              Connect with our Academic Coordinator or submit an admission enquiry.
            </p>
          </div>
          <Link
            to="/admission#enquiry-form"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white font-semibold transition"
          >
            Admission Enquiry <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
