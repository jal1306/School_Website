import { useEffect, useState } from 'react';
import { Award, Trophy, UserCheck } from 'lucide-react';
import { publicApi } from '../api';
import PageHeader from '../components/PageHeader';
import SmartImage from '../components/SmartImage';

const CATEGORIES = [
  'All',
  'Student Achievements',
  'Academic Achievements',
  'Sports Achievements',
  'Competition Winners',
  'School Awards',
];

export default function AchievementsPage() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    publicApi
      .getAchievements(category)
      .then(setItems)
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div>
      <PageHeader
        title="Achievements & Honours"
        subtitle="Celebrating academic distinction, sports championships, Olympiad winners, cultural excellence, and institutional awards."
        breadcrumb="Achievements"
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                category === cat
                  ? 'bg-[#0F2942] text-white shadow-sm'
                  : 'bg-white border border-[#E7E0D3] text-slate-600 hover:border-[#0F2942]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-slate-500 py-10">Loading achievements...</div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E7E0D3] p-8 text-center text-slate-500">
            No achievements recorded in this category yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-[#E7E0D3] overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col"
              >
                <div className="relative h-52">
                  <SmartImage
                    src={item.image_url}
                    alt={item.title}
                    fallbackSrc="/uploads/seed/achievement-award.jpg"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#C86D2D] text-white text-xs font-bold shadow-sm">
                    {item.year}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1B6B58]">
                      <Trophy className="w-3.5 h-3.5" />
                      {item.category}
                    </div>
                    <h2 className="mt-1.5 font-serif text-xl font-bold text-[#0F2942] leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {(item.student_name || item.student_class) && (
                    <div className="pt-3 border-t border-[#EFE9DE] flex items-center gap-2 text-xs font-semibold text-[#0F2942]">
                      <UserCheck className="w-4 h-4 text-[#C86D2D] shrink-0" />
                      <span>
                        {item.student_name}
                        {item.student_class ? ` (${item.student_class})` : ''}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
