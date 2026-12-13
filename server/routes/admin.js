import express from 'express';
import { db } from '../db.js';
import { requireAdmin, signToken, verifyPassword } from '../utils/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

function parseJsonSafe(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function slugify(text) {
  return (text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Admin login
router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email?.trim() || !password) {
    return res.status(400).json({ error: 'Email/username and password are required.' });
  }

  const identifier = email.trim().toLowerCase();
  const admin = db
    .prepare('SELECT * FROM admins WHERE LOWER(email) = ? OR LOWER(username) = ?')
    .get(identifier, identifier);

  if (!admin || !verifyPassword(password, admin.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials. Please check your email and password.' });
  }

  const token = signToken({
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  });

  res.json({
    token,
    admin: {
      id: admin.id,
      email: admin.email,
      username: admin.username,
      name: admin.name,
      role: admin.role,
    },
  });
});

// Protected admin routes below
router.use(requireAdmin);

router.get('/me', (req, res) => {
  res.json({ admin: req.admin });
});

router.get('/dashboard', (_req, res) => {
  const stats = {
    academics: db.prepare('SELECT COUNT(*) as count FROM academics').get().count,
    facilities: db.prepare('SELECT COUNT(*) as count FROM facilities').get().count,
    events: db.prepare('SELECT COUNT(*) as count FROM events').get().count,
    albums: db.prepare('SELECT COUNT(*) as count FROM gallery_albums').get().count,
    galleryImages: db.prepare('SELECT COUNT(*) as count FROM gallery_images').get().count,
    achievements: db.prepare('SELECT COUNT(*) as count FROM achievements').get().count,
    admissionEnquiries: db.prepare('SELECT COUNT(*) as count FROM admission_enquiries').get().count,
    newAdmissionEnquiries: db.prepare("SELECT COUNT(*) as count FROM admission_enquiries WHERE status = 'New'").get().count,
    contactEnquiries: db.prepare('SELECT COUNT(*) as count FROM contact_enquiries').get().count,
    unreadContactEnquiries: db.prepare("SELECT COUNT(*) as count FROM contact_enquiries WHERE status = 'Unread'").get().count,
  };

  const recentAdmissions = db
    .prepare('SELECT * FROM admission_enquiries ORDER BY id DESC LIMIT 5')
    .all();
  const recentContacts = db
    .prepare('SELECT * FROM contact_enquiries ORDER BY id DESC LIMIT 5')
    .all();

  res.json({ stats, recentAdmissions, recentContacts });
});

// Single file upload endpoint
router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided.' });
  }
  res.status(201).json({ url: `/uploads/${req.file.filename}`, filename: req.file.filename });
});

// Profile (Home + About + Principal + Admissions Info)
router.put('/profile', (req, res) => {
  const current = db.prepare('SELECT * FROM site_profile WHERE id = 1').get();
  if (!current) return res.status(404).json({ error: 'Site profile not initialized.' });

  const body = req.body || {};
  const statsJson = body.stats ? JSON.stringify(body.stats) : current.stats_json;
  const admissionsJson = body.admissions_info
    ? JSON.stringify(body.admissions_info)
    : current.admissions_info_json;

  db.prepare(`
    UPDATE site_profile SET
      school_name = ?,
      tagline = ?,
      short_intro = ?,
      banner_title = ?,
      banner_subtitle = ?,
      banner_image = ?,
      banner_cta_text = ?,
      about_intro = ?,
      about_history = ?,
      vision = ?,
      mission = ?,
      principal_name = ?,
      principal_title = ?,
      principal_photo = ?,
      principal_message = ?,
      stats_json = ?,
      admissions_info_json = ?,
      updated_at = datetime('now')
    WHERE id = 1
  `).run(
    body.school_name ?? current.school_name,
    body.tagline ?? current.tagline,
    body.short_intro ?? current.short_intro,
    body.banner_title ?? current.banner_title,
    body.banner_subtitle ?? current.banner_subtitle,
    body.banner_image ?? current.banner_image,
    body.banner_cta_text ?? current.banner_cta_text,
    body.about_intro ?? current.about_intro,
    body.about_history ?? current.about_history,
    body.vision ?? current.vision,
    body.mission ?? current.mission,
    body.principal_name ?? current.principal_name,
    body.principal_title ?? current.principal_title,
    body.principal_photo ?? current.principal_photo,
    body.principal_message ?? current.principal_message,
    statsJson,
    admissionsJson
  );

  const updated = db.prepare('SELECT * FROM site_profile WHERE id = 1').get();
  res.json({
    ...updated,
    stats: parseJsonSafe(updated.stats_json, []),
    admissions_info: parseJsonSafe(updated.admissions_info_json, {}),
  });
});

// Contact settings
router.put('/contact-settings', (req, res) => {
  const current = db.prepare('SELECT * FROM contact_settings WHERE id = 1').get();
  if (!current) return res.status(404).json({ error: 'Contact settings not initialized.' });

  const b = req.body || {};
  db.prepare(`
    UPDATE contact_settings SET
      address = ?,
      phone = ?,
      alt_phone = ?,
      email = ?,
      admissions_email = ?,
      office_timings = ?,
      google_map_embed_url = ?,
      facebook_url = ?,
      instagram_url = ?,
      youtube_url = ?,
      linkedin_url = ?,
      twitter_url = ?,
      updated_at = datetime('now')
    WHERE id = 1
  `).run(
    b.address ?? current.address,
    b.phone ?? current.phone,
    b.alt_phone ?? current.alt_phone,
    b.email ?? current.email,
    b.admissions_email ?? current.admissions_email,
    b.office_timings ?? current.office_timings,
    b.google_map_embed_url ?? current.google_map_embed_url,
    b.facebook_url ?? current.facebook_url,
    b.instagram_url ?? current.instagram_url,
    b.youtube_url ?? current.youtube_url,
    b.linkedin_url ?? current.linkedin_url,
    b.twitter_url ?? current.twitter_url
  );

  res.json(db.prepare('SELECT * FROM contact_settings WHERE id = 1').get());
});

// Academics CRUD
router.post('/academics', (req, res) => {
  const { title, grade_range, curriculum, methodology, description, highlights, sort_order } = req.body || {};
  if (!title?.trim() || !grade_range?.trim() || !curriculum?.trim()) {
    return res.status(400).json({ error: 'Title, grade range, and curriculum are required.' });
  }
  const info = db
    .prepare(`
      INSERT INTO academics (title, grade_range, curriculum, methodology, description, highlights_json, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      title.trim(),
      grade_range.trim(),
      curriculum.trim(),
      (methodology || '').trim(),
      (description || '').trim(),
      JSON.stringify(Array.isArray(highlights) ? highlights : []),
      Number(sort_order || 0)
    );
  const item = db.prepare('SELECT * FROM academics WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ ...item, highlights: parseJsonSafe(item.highlights_json, []) });
});

router.put('/academics/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM academics WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Academic entry not found.' });

  const b = req.body || {};
  const highlightsJson = Array.isArray(b.highlights) ? JSON.stringify(b.highlights) : current.highlights_json;

  db.prepare(`
    UPDATE academics SET
      title = ?, grade_range = ?, curriculum = ?, methodology = ?, description = ?,
      highlights_json = ?, sort_order = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    b.title ?? current.title,
    b.grade_range ?? current.grade_range,
    b.curriculum ?? current.curriculum,
    b.methodology ?? current.methodology,
    b.description ?? current.description,
    highlightsJson,
    b.sort_order !== undefined ? Number(b.sort_order) : current.sort_order,
    req.params.id
  );
  const updated = db.prepare('SELECT * FROM academics WHERE id = ?').get(req.params.id);
  res.json({ ...updated, highlights: parseJsonSafe(updated.highlights_json, []) });
});

router.delete('/academics/:id', (req, res) => {
  const info = db.prepare('DELETE FROM academics WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Academic entry not found.' });
  res.json({ deleted: true });
});

// Facilities CRUD
router.post('/facilities', (req, res) => {
  const { name, category, short_summary, description, image_url, features, sort_order } = req.body || {};
  if (!name?.trim() || !short_summary?.trim()) {
    return res.status(400).json({ error: 'Facility name and short summary are required.' });
  }
  const info = db
    .prepare(`
      INSERT INTO facilities (name, category, short_summary, description, image_url, features_json, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      name.trim(),
      (category || 'Campus Facility').trim(),
      short_summary.trim(),
      (description || short_summary).trim(),
      image_url || '/uploads/seed/hero-campus.jpg',
      JSON.stringify(Array.isArray(features) ? features : []),
      Number(sort_order || 0)
    );
  const item = db.prepare('SELECT * FROM facilities WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ ...item, features: parseJsonSafe(item.features_json, []) });
});

router.put('/facilities/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM facilities WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Facility not found.' });

  const b = req.body || {};
  const featuresJson = Array.isArray(b.features) ? JSON.stringify(b.features) : current.features_json;
  db.prepare(`
    UPDATE facilities SET
      name = ?, category = ?, short_summary = ?, description = ?, image_url = ?,
      features_json = ?, sort_order = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    b.name ?? current.name,
    b.category ?? current.category,
    b.short_summary ?? current.short_summary,
    b.description ?? current.description,
    b.image_url ?? current.image_url,
    featuresJson,
    b.sort_order !== undefined ? Number(b.sort_order) : current.sort_order,
    req.params.id
  );
  const updated = db.prepare('SELECT * FROM facilities WHERE id = ?').get(req.params.id);
  res.json({ ...updated, features: parseJsonSafe(updated.features_json, []) });
});

router.delete('/facilities/:id', (req, res) => {
  const info = db.prepare('DELETE FROM facilities WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Facility not found.' });
  res.json({ deleted: true });
});

// Events CRUD
router.post('/events', (req, res) => {
  const { title, event_date, event_time, location, category, description, image_url, is_featured } = req.body || {};
  if (!title?.trim() || !event_date?.trim() || !description?.trim()) {
    return res.status(400).json({ error: 'Event title, date, and description are required.' });
  }
  const info = db
    .prepare(`
      INSERT INTO events (title, event_date, event_time, location, category, description, image_url, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      title.trim(),
      event_date.trim(),
      (event_time || '09:00 AM').trim(),
      (location || 'Main Campus').trim(),
      (category || 'School Event').trim(),
      description.trim(),
      image_url || '/uploads/seed/hero-campus.jpg',
      is_featured ? 1 : 0
    );
  res.status(201).json(db.prepare('SELECT * FROM events WHERE id = ?').get(info.lastInsertRowid));
});

router.put('/events/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Event not found.' });

  const b = req.body || {};
  db.prepare(`
    UPDATE events SET
      title = ?, event_date = ?, event_time = ?, location = ?, category = ?,
      description = ?, image_url = ?, is_featured = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    b.title ?? current.title,
    b.event_date ?? current.event_date,
    b.event_time ?? current.event_time,
    b.location ?? current.location,
    b.category ?? current.category,
    b.description ?? current.description,
    b.image_url ?? current.image_url,
    b.is_featured !== undefined ? (b.is_featured ? 1 : 0) : current.is_featured,
    req.params.id
  );
  res.json(db.prepare('SELECT * FROM events WHERE id = ?').get(req.params.id));
});

router.delete('/events/:id', (req, res) => {
  const info = db.prepare('DELETE FROM events WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Event not found.' });
  res.json({ deleted: true });
});

// Gallery Albums & Multi-Image Uploads
router.post('/gallery/albums', (req, res) => {
  const { name, description, cover_image, sort_order } = req.body || {};
  if (!name?.trim()) {
    return res.status(400).json({ error: 'Album name is required.' });
  }
  const baseSlug = slugify(name) || `album-${Date.now()}`;
  let slug = baseSlug;
  const existing = db.prepare('SELECT id FROM gallery_albums WHERE slug = ?').get(slug);
  if (existing) slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

  const info = db
    .prepare(`
      INSERT INTO gallery_albums (name, slug, description, cover_image, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `)
    .run(name.trim(), slug, (description || '').trim(), cover_image || '', Number(sort_order || 0));
  res.status(201).json(db.prepare('SELECT * FROM gallery_albums WHERE id = ?').get(info.lastInsertRowid));
});

router.delete('/gallery/albums/:id', (req, res) => {
  const info = db.prepare('DELETE FROM gallery_albums WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Album not found.' });
  res.json({ deleted: true });
});

router.post('/gallery/albums/:id/images', upload.array('images', 20), (req, res) => {
  const album = db.prepare('SELECT * FROM gallery_albums WHERE id = ?').get(req.params.id);
  if (!album) return res.status(404).json({ error: 'Gallery album not found.' });

  const inserted = [];
  const files = req.files || [];
  const titlePrefix = (req.body?.title || album.name).trim();
  const caption = (req.body?.caption || '').trim();

  if (files.length > 0) {
    const stmt = db.prepare('INSERT INTO gallery_images (album_id, title, caption, image_url) VALUES (?, ?, ?, ?)');
    files.forEach((file, index) => {
      const url = `/uploads/${file.filename}`;
      const label = files.length > 1 ? `${titlePrefix} #${index + 1}` : titlePrefix;
      const info = stmt.run(album.id, label, caption, url);
      inserted.push(db.prepare('SELECT * FROM gallery_images WHERE id = ?').get(info.lastInsertRowid));
    });

    if (!album.cover_image && inserted[0]) {
      db.prepare('UPDATE gallery_albums SET cover_image = ? WHERE id = ?').run(inserted[0].image_url, album.id);
    }
  } else if (req.body?.image_url?.trim()) {
    const info = db
      .prepare('INSERT INTO gallery_images (album_id, title, caption, image_url) VALUES (?, ?, ?, ?)')
      .run(album.id, titlePrefix, caption, req.body.image_url.trim());
    inserted.push(db.prepare('SELECT * FROM gallery_images WHERE id = ?').get(info.lastInsertRowid));
  } else {
    return res.status(400).json({ error: 'Please select one or more images to upload.' });
  }

  res.status(201).json({ uploaded: inserted });
});

router.delete('/gallery/images/:id', (req, res) => {
  const info = db.prepare('DELETE FROM gallery_images WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Gallery image not found.' });
  res.json({ deleted: true });
});

// Achievements CRUD
router.post('/achievements', (req, res) => {
  const { title, category, student_name, student_class, year, description, image_url } = req.body || {};
  if (!title?.trim() || !category?.trim() || !year?.trim() || !description?.trim()) {
    return res.status(400).json({ error: 'Title, category, year, and description are required.' });
  }
  const info = db
    .prepare(`
      INSERT INTO achievements (title, category, student_name, student_class, year, description, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      title.trim(),
      category.trim(),
      (student_name || '').trim(),
      (student_class || '').trim(),
      year.trim(),
      description.trim(),
      image_url || '/uploads/seed/achievement-award.jpg'
    );
  res.status(201).json(db.prepare('SELECT * FROM achievements WHERE id = ?').get(info.lastInsertRowid));
});

router.put('/achievements/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM achievements WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Achievement not found.' });
  const b = req.body || {};
  db.prepare(`
    UPDATE achievements SET
      title = ?, category = ?, student_name = ?, student_class = ?, year = ?,
      description = ?, image_url = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    b.title ?? current.title,
    b.category ?? current.category,
    b.student_name ?? current.student_name,
    b.student_class ?? current.student_class,
    b.year ?? current.year,
    b.description ?? current.description,
    b.image_url ?? current.image_url,
    req.params.id
  );
  res.json(db.prepare('SELECT * FROM achievements WHERE id = ?').get(req.params.id));
});

router.delete('/achievements/:id', (req, res) => {
  const info = db.prepare('DELETE FROM achievements WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Achievement not found.' });
  res.json({ deleted: true });
});

// Admission Enquiries management
router.get('/enquiries/admission', (_req, res) => {
  const rows = db.prepare('SELECT * FROM admission_enquiries ORDER BY id DESC').all();
  res.json(rows);
});

router.patch('/enquiries/admission/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM admission_enquiries WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Admission enquiry not found.' });

  const { status, admin_notes } = req.body || {};
  db.prepare(`
    UPDATE admission_enquiries SET
      status = ?, admin_notes = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(status ?? current.status, admin_notes ?? current.admin_notes, req.params.id);

  res.json(db.prepare('SELECT * FROM admission_enquiries WHERE id = ?').get(req.params.id));
});

router.delete('/enquiries/admission/:id', (req, res) => {
  const info = db.prepare('DELETE FROM admission_enquiries WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Admission enquiry not found.' });
  res.json({ deleted: true });
});

// Contact Enquiries management
router.get('/enquiries/contact', (_req, res) => {
  const rows = db.prepare('SELECT * FROM contact_enquiries ORDER BY id DESC').all();
  res.json(rows);
});

router.patch('/enquiries/contact/:id', (req, res) => {
  const current = db.prepare('SELECT * FROM contact_enquiries WHERE id = ?').get(req.params.id);
  if (!current) return res.status(404).json({ error: 'Contact enquiry not found.' });

  const { status } = req.body || {};
  db.prepare(`
    UPDATE contact_enquiries SET status = ?, updated_at = datetime('now') WHERE id = ?
  `).run(status ?? current.status, req.params.id);

  res.json(db.prepare('SELECT * FROM contact_enquiries WHERE id = ?').get(req.params.id));
});

router.delete('/enquiries/contact/:id', (req, res) => {
  const info = db.prepare('DELETE FROM contact_enquiries WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Contact enquiry not found.' });
  res.json({ deleted: true });
});

export default router;
