import { useEffect, useState, useCallback } from 'react';
import { FolderPlus, Trash2, Upload, Images, Loader2 } from 'lucide-react';
import { adminApi, publicApi } from '../../api';
import SmartImage from '../SmartImage';

export default function AdminGalleryTab() {
  const [albums, setAlbums] = useState([]);
  const [selectedAlbumId, setSelectedAlbumId] = useState('');
  const [newAlbum, setNewAlbum] = useState({ name: '', description: '' });
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCaption, setUploadCaption] = useState('');
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');

  const loadGallery = useCallback(async () => {
    const data = await publicApi.getGallery();
    setAlbums(data.albums || []);
    if (!selectedAlbumId && data.albums?.length) {
      setSelectedAlbumId(String(data.albums[0].id));
    }
  }, [selectedAlbumId]);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  const handleCreateAlbum = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const created = await adminApi.createAlbum(newAlbum);
      setNewAlbum({ name: '', description: '' });
      setStatusMsg(`Album "${created.name}" created.`);
      setSelectedAlbumId(String(created.id));
      await loadGallery();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteAlbum = async (id, name) => {
    if (!window.confirm(`Delete album "${name}" and all its images?`)) return;
    await adminApi.deleteAlbum(id);
    if (String(id) === selectedAlbumId) setSelectedAlbumId('');
    await loadGallery();
  };

  const handleMultiUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !selectedAlbumId) return;
    setUploading(true);
    setError('');
    setStatusMsg('');
    try {
      const res = await adminApi.uploadAlbumImages(selectedAlbumId, files, uploadTitle, uploadCaption);
      setStatusMsg(`Uploaded ${res.uploaded.length} image(s) successfully.`);
      setUploadTitle('');
      setUploadCaption('');
      await loadGallery();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteImage = async (imageId) => {
    await adminApi.deleteGalleryImage(imageId);
    await loadGallery();
  };

  const activeAlbum = albums.find((a) => String(a.id) === String(selectedAlbumId));

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          {statusMsg}
        </div>
      )}
      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Create New Album */}
      <form
        onSubmit={handleCreateAlbum}
        className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-4"
      >
        <h2 className="font-serif text-xl font-bold text-[#0F2942] flex items-center gap-2">
          <FolderPlus className="w-5 h-5 text-[#C86D2D]" />
          Create Gallery Album / Category
        </h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Album Name (e.g., Science Fair 2027)"
            value={newAlbum.name}
            onChange={(e) => setNewAlbum({ ...newAlbum, name: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <input
            type="text"
            placeholder="Short description..."
            value={newAlbum.description}
            onChange={(e) => setNewAlbum({ ...newAlbum, description: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#0F2942] hover:bg-[#173A5B] text-white text-sm font-semibold cursor-pointer transition"
          >
            Create Album
          </button>
        </div>
      </form>

      {/* Album Selector & Multiple Image Uploader */}
      <div className="bg-white rounded-2xl border border-[#E7E0D3] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-xl font-bold text-[#0F2942] flex items-center gap-2">
            <Images className="w-5 h-5 text-[#C86D2D]" />
            Manage Album Images
          </h3>
          {activeAlbum && (
            <button
              type="button"
              onClick={() => handleDeleteAlbum(activeAlbum.id, activeAlbum.name)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete Album
            </button>
          )}
        </div>

        {/* Album Pills */}
        <div className="flex flex-wrap gap-2">
          {albums.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setSelectedAlbumId(String(a.id))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                String(selectedAlbumId) === String(a.id)
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-[#FAF8F4] border border-[#E7E0D3] text-slate-700 hover:border-[#0F2942]'
              }`}
            >
              {a.name} ({a.image_count})
            </button>
          ))}
        </div>

        {/* Multi-File Upload Box */}
        {activeAlbum && (
          <div className="p-4 rounded-xl bg-[#FAF8F4] border border-dashed border-[#C86D2D]/60 space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Photo Title (optional, applied to uploaded batch)"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-[#D8D0C2] bg-white text-sm"
              />
              <input
                type="text"
                placeholder="Caption (optional)"
                value={uploadCaption}
                onChange={(e) => setUploadCaption(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-[#D8D0C2] bg-white text-sm"
              />
            </div>

            <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C86D2D] hover:bg-[#B25C20] text-white text-sm font-semibold cursor-pointer transition">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploading ? 'Uploading Images...' : `Upload Multiple Images to "${activeAlbum.name}"`}
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleMultiUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        )}

        {/* Images Grid */}
        {activeAlbum && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {(activeAlbum.images || []).map((img) => (
              <div
                key={img.id}
                className="group relative rounded-xl overflow-hidden border border-[#E7E0D3] bg-slate-100"
              >
                <SmartImage
                  src={img.image_url}
                  alt={img.title || 'Gallery'}
                  className="w-full h-36 object-cover"
                />
                <div className="p-2.5 bg-white text-xs">
                  <div className="font-semibold text-[#0F2942] truncate">{img.title || 'Untitled'}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteImage(img.id)}
                  title="Delete image"
                  className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-red-600/90 hover:bg-red-700 text-white flex items-center justify-center shadow cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
