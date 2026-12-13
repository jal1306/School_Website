import { useEffect, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Images, FolderOpen, ZoomIn } from 'lucide-react';
import { publicApi } from '../api';
import PageHeader from '../components/PageHeader';
import SmartImage from '../components/SmartImage';

export default function GalleryPage() {
  const [albums, setAlbums] = useState([]);
  const [selectedAlbumId, setSelectedAlbumId] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicApi
      .getGallery()
      .then((res) => setAlbums(res.albums || []))
      .finally(() => setLoading(false));
  }, []);

  const visibleAlbums =
    selectedAlbumId === 'all'
      ? albums
      : albums.filter((a) => String(a.id) === String(selectedAlbumId));

  const visibleImages = visibleAlbums.flatMap((album) =>
    (album.images || []).map((img) => ({ ...img, albumName: album.name }))
  );

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || visibleImages.length === 0 ? null : (prev + 1) % visibleImages.length
    );
  }, [visibleImages.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || visibleImages.length === 0
        ? null
        : (prev - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const activePhoto = lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  return (
    <div>
      <PageHeader
        title="Campus Photo Gallery"
        subtitle="Explore moments of joy, creativity, sports, celebrations, and everyday learning across our school albums."
        breadcrumb="Gallery"
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {loading ? (
          <div className="text-slate-500 py-10">Loading gallery albums...</div>
        ) : (
          <>
            {/* Album / Category Filter Bar */}
            <div>
              <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                <h2 className="font-serif text-2xl font-bold text-[#0F2942] flex items-center gap-2">
                  <FolderOpen className="w-5 h-5 text-[#C86D2D]" />
                  Photo Albums & Categories
                </h2>
                <span className="text-sm text-slate-500">
                  Showing {visibleImages.length} {visibleImages.length === 1 ? 'photo' : 'photos'}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedAlbumId('all')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                    selectedAlbumId === 'all'
                      ? 'bg-[#0F2942] text-white shadow-sm'
                      : 'bg-white border border-[#E7E0D3] text-slate-600 hover:border-[#0F2942]'
                  }`}
                >
                  All Albums
                </button>
                {albums.map((album) => (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => setSelectedAlbumId(String(album.id))}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                      String(selectedAlbumId) === String(album.id)
                        ? 'bg-[#0F2942] text-white shadow-sm'
                        : 'bg-white border border-[#E7E0D3] text-slate-600 hover:border-[#0F2942]'
                    }`}
                  >
                    {album.name} ({album.image_count})
                  </button>
                ))}
              </div>
            </div>

            {/* Album Cover Cards when viewing All */}
            {selectedAlbumId === 'all' && albums.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                {albums.map((album) => (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => setSelectedAlbumId(String(album.id))}
                    className="group text-left bg-white rounded-2xl border border-[#E7E0D3] overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer"
                  >
                    <div className="relative h-36 overflow-hidden">
                      <SmartImage
                        src={album.cover_image}
                        alt={album.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#091929]/80 text-white text-[11px] font-semibold">
                        {album.image_count} photos
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif font-bold text-[#0F2942] text-base">
                        {album.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                        {album.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Image Grid */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Images className="w-5 h-5 text-[#C86D2D]" />
                <h2 className="font-serif text-2xl font-bold text-[#0F2942]">
                  {selectedAlbumId === 'all'
                    ? 'All Campus Photographs'
                    : visibleAlbums[0]?.name || 'Album Photos'}
                </h2>
              </div>

              {visibleImages.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#E7E0D3] p-8 text-center text-slate-500">
                  No images in this album yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {visibleImages.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 border border-[#E7E0D3] text-left cursor-pointer"
                    >
                      <SmartImage
                        src={img.image_url}
                        alt={img.title || img.albumName}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#091929]/80 via-[#091929]/15 to-transparent opacity-0 group-hover:opacity-100 transition p-4 flex flex-col justify-between">
                        <div className="self-end w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center">
                          <ZoomIn className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                            {img.albumName}
                          </div>
                          <div className="text-sm font-semibold text-white">
                            {img.title || 'Campus Moment'}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </section>

      {/* Full-Screen Lightbox Preview */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SmartImage
              src={activePhoto.image_url}
              alt={activePhoto.title || 'Gallery photo'}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center text-white max-w-2xl px-4">
              <div className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                {activePhoto.albumName} • {lightboxIndex + 1} / {visibleImages.length}
              </div>
              <h3 className="mt-1 font-serif text-xl font-bold">
                {activePhoto.title || 'Campus Memory'}
              </h3>
              {activePhoto.caption && (
                <p className="mt-1 text-sm text-slate-300">{activePhoto.caption}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
