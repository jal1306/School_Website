import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { publicApi } from '../api';
import PageHeader from '../components/PageHeader';
import SmartImage from '../components/SmartImage';

export default function FacilitiesPage() {
  const [facilities, setFacilities] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicApi
      .getFacilities()
      .then(setFacilities)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(facilities.map((f) => f.category))];
  const filtered =
    selectedCategory === 'All'
      ? facilities
      : facilities.filter((f) => f.category === selectedCategory);

  return (
    <div>
      <PageHeader
        title="Campus Facilities"
        subtitle="Thoughtfully designed learning spaces, modern laboratories, lush athletic grounds, and GPS-monitored safety systems supporting every student."
        breadcrumb="Facilities"
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0F2942] text-white shadow-sm'
                  : 'bg-white border border-[#E7E0D3] text-slate-600 hover:border-[#0F2942]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-slate-500 py-10">Loading campus facilities...</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {filtered.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-3xl border border-[#E7E0D3] overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <SmartImage
                    src={fac.image_url}
                    alt={fac.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#091929]/85 text-amber-300 text-xs font-semibold">
                    {fac.category}
                  </span>
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#0F2942]">{fac.name}</h2>
                    <p className="mt-2 text-sm font-medium text-[#C86D2D]">{fac.short_summary}</p>
                    <p className="mt-3 text-slate-600 text-sm leading-relaxed">{fac.description}</p>
                  </div>

                  {fac.features?.length > 0 && (
                    <div className="pt-4 border-t border-[#EFE9DE] grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {fac.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <span className="w-5 h-5 rounded-full bg-[#1B6B58]/10 text-[#1B6B58] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{feat}</span>
                        </div>
                      ))}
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
