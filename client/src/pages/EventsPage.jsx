import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { publicApi } from '../api';
import PageHeader from '../components/PageHeader';
import SmartImage from '../components/SmartImage';

function EventCard({ event, badge }) {
  return (
    <div className="bg-white rounded-3xl border border-[#E7E0D3] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col">
      <div className="relative h-56">
        <SmartImage src={event.image_url} alt={event.title} className="w-full h-full object-cover" />
        <span
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-xs ${
            badge === 'Upcoming'
              ? 'bg-[#C86D2D] text-white'
              : 'bg-[#091929]/85 text-slate-200'
          }`}
        >
          {badge}
        </span>
        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/95 text-[#0F2942] text-xs font-semibold">
          {event.category}
        </span>
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium mb-2">
            <span className="inline-flex items-center gap-1.5 text-[#0F2942] font-semibold">
              <Calendar className="w-4 h-4 text-[#C86D2D]" />
              {event.event_date}
            </span>
            {event.event_time && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#1B6B58]" />
                {event.event_time}
              </span>
            )}
          </div>
          <h3 className="font-serif text-xl font-bold text-[#0F2942] leading-snug">
            {event.title}
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{event.description}</p>
        </div>
        {event.location && (
          <div className="pt-3 border-t border-[#EFE9DE] flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="w-4 h-4 text-[#C86D2D] shrink-0" />
            <span>{event.location}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EventsPage() {
  const [data, setData] = useState({ upcoming: [], previous: [] });
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicApi
      .getEvents()
      .then((res) => setData({ upcoming: res.upcoming || [], previous: res.previous || [] }))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <PageHeader
        title="School Events & Calendar"
        subtitle="Stay connected with upcoming academic expos, open houses, athletic meets, and celebrated campus memories."
        breadcrumb="Events"
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `All Events (${data.upcoming.length + data.previous.length})` },
            { id: 'upcoming', label: `Upcoming Events (${data.upcoming.length})` },
            { id: 'previous', label: `Previous Events (${data.previous.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#0F2942] text-white shadow-sm'
                  : 'bg-white border border-[#E7E0D3] text-slate-600 hover:border-[#0F2942]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-slate-500 py-10">Loading school events...</div>
        ) : (
          <div className="space-y-14">
            {(filter === 'all' || filter === 'upcoming') && (
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942] mb-6">
                  Upcoming Events
                </h2>
                {data.upcoming.length === 0 ? (
                  <p className="text-slate-500 bg-white rounded-2xl p-6 border border-[#E7E0D3]">
                    No upcoming events scheduled right now. Check back soon!
                  </p>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.upcoming.map((ev) => (
                      <EventCard key={ev.id} event={ev} badge="Upcoming" />
                    ))}
                  </div>
                )}
              </div>
            )}

            {(filter === 'all' || filter === 'previous') && (
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2942] mb-6">
                  Previous Events
                </h2>
                {data.previous.length === 0 ? (
                  <p className="text-slate-500 bg-white rounded-2xl p-6 border border-[#E7E0D3]">
                    No previous events archived yet.
                  </p>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.previous.map((ev) => (
                      <EventCard key={ev.id} event={ev} badge="Previous" />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
