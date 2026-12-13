import express from 'express';
import { db } from '../db.js';

const router = express.Router();

function parseJsonSafe(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

router.get('/site-data', (_req, res) => {
  const profile = db.prepare('SELECT * FROM site_profile WHERE id = 1').get();
  const contact = db.prepare('SELECT * FROM contact_settings WHERE id = 1').get();

  res.json({
    profile: profile
      ? {
          ...profile,
          stats: parseJsonSafe(profile.stats_json, []),
          admissions_info: parseJsonSafe(profile.admissions_info_json, {}),
        }
      : null,
    contact: contact || null,
  });
});

router.get('/academics', (_req, res) => {
  const rows = db.prepare('SELECT * FROM academics ORDER BY sort_order ASC, id ASC').all();
  res.json(
    rows.map((r) => ({
      ...r,
      highlights: parseJsonSafe(r.highlights_json, []),
    }))
  );
});

router.get('/facilities', (_req, res) => {
  const rows = db.prepare('SELECT * FROM facilities ORDER BY sort_order ASC, id ASC').all();
  res.json(
    rows.map((r) => ({
      ...r,
      features: parseJsonSafe(r.features_json, []),
    }))
  );
});

router.get('/events', (_req, res) => {
  const rows = db.prepare('SELECT * FROM events ORDER BY event_date DESC, id DESC').all();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = rows
    .filter((e) => e.event_date >= today)
    .sort((a, b) => a.event_date.localeCompare(b.event_date));
  const previous = rows
    .filter((e) => e.event_date < today)
    .sort((a, b) => b.event_date.localeCompare(a.event_date));

  res.json({ all: rows, upcoming, previous });
});

router.get('/gallery', (_req, res) => {
  const albums = db.prepare('SELECT * FROM gallery_albums ORDER BY sort_order ASC, id ASC').all();
  const images = db.prepare('SELECT * FROM gallery_images ORDER BY id DESC').all();

  const albumsWithImages = albums.map((album) => {
    const albumImages = images.filter((img) => img.album_id === album.id);
    return {
      ...album,
      image_count: albumImages.length,
      cover_image: album.cover_image || albumImages[0]?.image_url || '/uploads/seed/hero-campus.jpg',
      images: albumImages,
    };
  });

  res.json({ albums: albumsWithImages, images });
});

router.get('/achievements', (req, res) => {
  const { category } = req.query;
  const rows = category && category !== 'All'
    ? db.prepare('SELECT * FROM achievements WHERE category = ? ORDER BY year DESC, id DESC').all(category)
    : db.prepare('SELECT * FROM achievements ORDER BY year DESC, id DESC').all();
  res.json(rows);
});

router.post('/enquiries/admission', (req, res) => {
  const { parent_name, student_name, dob, applying_class, mobile, email, message } = req.body || {};

  if (!parent_name?.trim() || !student_name?.trim() || !dob?.trim() || !applying_class?.trim() || !mobile?.trim() || !email?.trim()) {
    return res.status(400).json({ error: 'Please complete all required admission enquiry fields.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const digits = mobile.replace(/\D/g, '');
  if (digits.length < 10) {
    return res.status(400).json({ error: 'Please provide a valid 10+ digit mobile number.' });
  }

  const rand = Math.floor(1000 + Math.random() * 9000);
  const reference_code = `NHIS-${new Date().getFullYear()}-${rand}`;

  const result = db
    .prepare(`
      INSERT INTO admission_enquiries (reference_code, parent_name, student_name, dob, applying_class, mobile, email, message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      reference_code,
      parent_name.trim(),
      student_name.trim(),
      dob.trim(),
      applying_class.trim(),
      mobile.trim(),
      email.trim(),
      (message || '').trim()
    );

  const created = db.prepare('SELECT * FROM admission_enquiries WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({
    message: 'Admission enquiry submitted successfully.',
    enquiry: created,
  });
});

router.post('/enquiries/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !phone?.trim() || !subject?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Please fill in all fields of the contact form.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const result = db
    .prepare(`
      INSERT INTO contact_enquiries (name, email, phone, subject, message)
      VALUES (?, ?, ?, ?, ?)
    `)
    .run(name.trim(), email.trim(), phone.trim(), subject.trim(), message.trim());

  const created = db.prepare('SELECT * FROM contact_enquiries WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({
    message: 'Thank you for reaching out. Our school office will respond shortly.',
    enquiry: created,
  });
});

export default router;
