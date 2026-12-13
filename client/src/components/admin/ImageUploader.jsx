import { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { adminApi } from '../../api';
import SmartImage from '../SmartImage';

export default function ImageUploader({ label = 'Image', value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const res = await adminApi.uploadImage(file);
      onChange(res.url);
    } catch (error) {
      setErr(error.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {value && (
          <SmartImage
            src={value}
            alt={label}
            className="w-24 h-16 rounded-xl object-cover border border-[#E7E0D3] shrink-0"
          />
        )}
        <div className="flex-1 w-full space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder="/uploads/... or https://..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#D8D0C2] bg-[#FAF8F4] text-sm focus:bg-white focus:outline-none focus:border-[#0F2942]"
            />
            <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2942] hover:bg-[#173A5B] text-white text-xs font-semibold cursor-pointer shrink-0 transition">
              {uploading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              {uploading ? 'Uploading...' : 'Upload'}
              <input
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
          {err && <p className="text-xs text-red-600">{err}</p>}
        </div>
      </div>
    </div>
  );
}
